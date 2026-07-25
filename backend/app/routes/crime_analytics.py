from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session, joinedload
from sqlalchemy import func, extract
from ..database import get_db
from .. import crud, models
from ..auth import get_current_user
from typing import Optional

router = APIRouter()

@router.get("/crime/statistics")
def read_statistics(db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    return crud.get_statistics(db)

@router.get("/crime/trends")
def read_trends(db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    return crud.get_trends(db)

@router.get("/crime/categories")
def read_categories(db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    return crud.get_categories(db)

@router.get("/crime/areas")
def read_areas(db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    return crud.get_areas(db)

@router.get("/crime/timeline")
def read_timeline(db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    return crud.get_timeline(db)

@router.get("/crime/hotspots")
def read_hotspots(db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    return crud.get_hotspots(db)

@router.get("/crime/filter")
def read_filtered_crimes(
    crime_type: Optional[str] = Query(None, alias="type"),
    area: Optional[str] = None,
    policeStation: Optional[str] = Query(None, alias="policeStation"),
    dateFrom: Optional[str] = Query(None, alias="dateFrom"),
    dateTo: Optional[str] = Query(None, alias="dateTo"),
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user),
):
    return crud.get_filtered_crimes(
        db, crime_type=crime_type, area=area,
        police_station=policeStation,
        date_from=dateFrom, date_to=dateTo,
        skip=skip, limit=limit,
    )

@router.get("/crime/recent")
def read_recent_crimes(limit: int = 6, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    return crud.get_recent_crimes(db, limit=limit)

@router.get("/crime/activity")
def read_recent_activity(limit: int = 10, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    return crud.get_recent_activity(db, limit=limit)

@router.get("/locations")
def read_locations(skip: int = 0, limit: int = 200, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    locations = db.query(models.Location).offset(skip).limit(limit).all()
    return [
        {
            "location_id": l.location_id,
            "address": l.address,
            "city": l.city,
            "district": l.district,
            "latitude": l.latitude,
            "longitude": l.longitude,
        }
        for l in locations
    ]

@router.get("/crime/hotspot-details")
def read_hotspot_details(db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    rows = (
        db.query(
            models.Location.district,
            models.Location.city,
            models.Location.latitude,
            models.Location.longitude,
            func.count(models.Crime.crime_id).label("crime_count"),
        )
        .join(models.Crime, models.Crime.location_id == models.Location.location_id)
        .group_by(models.Location.district, models.Location.city, models.Location.latitude, models.Location.longitude)
        .order_by(func.count(models.Crime.crime_id).desc())
        .all()
    )
    max_count = rows[0].crime_count if rows else 1
    results = []
    for r in rows:
        pct = int((r.crime_count / max_count) * 100)
        if pct >= 80:
            risk = "Critical"
        elif pct >= 55:
            risk = "High"
        elif pct >= 30:
            risk = "Medium"
        else:
            risk = "Low"
        results.append({
            "district": r.district,
            "city": r.city,
            "latitude": float(r.latitude) if r.latitude else 0,
            "longitude": float(r.longitude) if r.longitude else 0,
            "crime_count": r.crime_count,
            "intensity": pct,
            "risk_level": risk,
        })
    return results

@router.get("/crime/prediction")
def read_prediction(db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    rows = (
        db.query(
            extract("year", models.Crime.crime_date).label("year"),
            extract("month", models.Crime.crime_date).label("month"),
            func.count(models.Crime.crime_id).label("count"),
        )
        .group_by("year", "month")
        .order_by("year", "month")
        .all()
    )

    historical = [{"year": int(r.year), "month": int(r.month), "count": r.count} for r in rows]

    if len(historical) < 2:
        return {"historical": historical, "predicted": [], "category_predictions": [], "area_risks": []}

    counts = [h["count"] for h in historical]
    n = len(counts)
    mean_x = (n - 1) / 2
    mean_y = sum(counts) / n
    ss_xy = sum((i - mean_x) * (counts[i] - mean_y) for i in range(n))
    ss_xx = sum((i - mean_x) ** 2 for i in range(n))
    slope = ss_xy / ss_xx if ss_xx != 0 else 0
    intercept = mean_y - slope * mean_x

    last = historical[-1]
    predicted = []
    for i in range(1, 7):
        future_idx = n + i - 1
        pred_count = max(0, round(intercept + slope * future_idx))
        future_month = (last["month"] - 1 + i) % 12 + 1
        future_year = last["year"] + (last["month"] - 1 + i) // 12
        predicted.append({
            "year": future_year,
            "month": future_month,
            "predicted_count": pred_count,
        })

    cat_rows = (
        db.query(models.Crime.crime_type, func.count(models.Crime.crime_id))
        .group_by(models.Crime.crime_type)
        .all()
    )
    cat_total = sum(r[1] for r in cat_rows) or 1
    category_predictions = []
    for name, count in cat_rows:
        cat_counts = [c for c in counts]
        avg = sum(cat_counts) / len(cat_counts) if cat_counts else 0
        ratio = count / cat_total
        pred_next = max(0, round(intercept * ratio * 6 + slope * ratio * 21))
        category_predictions.append({
            "crime_type": name,
            "current_count": count,
            "predicted_next_6m": pred_next,
            "trend": "increasing" if slope > 0 else "decreasing" if slope < 0 else "stable",
            "risk_score": min(100, round((count / cat_total) * 100 + abs(slope) * 5)),
        })

    area_rows = (
        db.query(
            models.Location.district,
            func.count(models.Crime.crime_id).label("cnt"),
        )
        .join(models.Crime, models.Crime.location_id == models.Location.location_id)
        .group_by(models.Location.district)
        .order_by(func.count(models.Crime.crime_id).desc())
        .all()
    )
    area_total = sum(r.cnt for r in area_rows) or 1
    area_risks = []
    for name, cnt in area_rows:
        pct = round((cnt / area_total) * 100, 1)
        if pct >= 25:
            level = "Critical"
        elif pct >= 15:
            level = "High"
        elif pct >= 8:
            level = "Medium"
        else:
            level = "Low"
        area_risks.append({
            "area": name,
            "current_cases": cnt,
            "share_pct": pct,
            "risk_level": level,
        })

    return {
        "historical": historical,
        "predicted": predicted,
        "overall_trend": "increasing" if slope > 0 else "decreasing" if slope < 0 else "stable",
        "slope": round(slope, 3),
        "category_predictions": sorted(category_predictions, key=lambda x: x["risk_score"], reverse=True),
        "area_risks": area_risks,
    }

@router.post("/chat/send")
def chat_send(payload: dict, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    message = payload.get("message", "").lower()

    if any(w in message for w in ["predict", "forecast", "future", "trend"]):
        pred = read_prediction(db=db, current_user=current_user)
        trend = pred.get("overall_trend", "stable")
        top_cat = pred["category_predictions"][0] if pred["category_predictions"] else None
        top_area = pred["area_risks"][0] if pred["area_risks"] else None
        reply = f"Crime Prediction Analysis:\n  Overall trend: {trend}\n"
        if top_cat:
            reply += f"  Highest risk category: {top_cat['crime_type']} (risk score: {top_cat['risk_score']}/100)\n"
        if top_area:
            reply += f"  Highest risk area: {top_area['area']} ({top_area['risk_level']} risk)\n"
        reply += f"  Next 6 months predicted: {sum(p['predicted_count'] for p in pred['predicted'])} total cases"
        return {"reply": reply}

    if any(w in message for w in ["hotspot", "hot spot", "area", "location", "district"]):
        areas = crud.get_areas(db)
        if areas:
            top = sorted(areas, key=lambda x: x["count"], reverse=True)[:5]
            area_str = "\n".join([f"  {a['area']}: {a['count']} cases" for a in top])
            return {"reply": f"Top crime hotspots:\n{area_str}"}
        return {"reply": "No location data available."}

    if any(w in message for w in ["robbery", "rob", "dacoity"]):
        crimes = db.query(models.Crime).filter(models.Crime.crime_type == "Robbery").options(joinedload(models.Crime.location)).all()
        if crimes:
            locations = [c.location.city if c.location else "Unknown" for c in crimes]
            return {"reply": f"Found {len(crimes)} robbery cases.\nLocations: {', '.join(set(locations))}\nStatus: {', '.join(set(c.status for c in crimes))}"}
        return {"reply": "No robbery cases found in the database."}

    if any(w in message for w in ["cyber", "fraud", "online", "hack"]):
        crimes = db.query(models.Crime).filter(models.Crime.crime_type.in_(["Cyber Crime", "Fraud"])).all()
        if crimes:
            solved = sum(1 for c in crimes if c.status == "Solved")
            return {"reply": f"Found {len(crimes)} cyber crime/fraud cases.\nSolved: {solved}\nPending: {len(crimes) - solved}"}
        return {"reply": "No cyber crime cases found."}

    if any(w in message for w in ["murder", "kill", "homicide"]):
        crimes = db.query(models.Crime).filter(models.Crime.crime_type == "Murder").all()
        if crimes:
            return {"reply": f"Found {len(crimes)} murder cases.\nSolved: {sum(1 for c in crimes if c.status == 'Solved')}\nOpen: {sum(1 for c in crimes if c.status == 'Open')}"}
        return {"reply": "No murder cases found."}

    if any(w in message for w in ["theft", "steal", "stolen"]):
        crimes = db.query(models.Crime).filter(models.Crime.crime_type == "Theft").all()
        if crimes:
            return {"reply": f"Found {len(crimes)} theft cases.\nSolved: {sum(1 for c in crimes if c.status == 'Solved')}\nPending: {sum(1 for c in crimes if c.status == 'Open')}"}
        return {"reply": "No theft cases found."}

    if any(w in message for w in ["criminal", "offender", "wanted", "arrest"]):
        offenders = db.query(models.Offender).all()
        if offenders:
            statuses = {}
            for o in offenders:
                statuses[o.criminal_status] = statuses.get(o.criminal_status, 0) + 1
            status_str = ", ".join(f"{k}: {v}" for k, v in statuses.items())
            return {"reply": f"Found {len(offenders)} offenders in the system.\nStatus breakdown: {status_str}"}
        return {"reply": "No offenders found in the database."}

    if any(w in message for w in ["statistic", "stats", "summary", "overview", "total"]):
        stats = crud.get_statistics(db)
        return {"reply": f"Crime Statistics:\n  Total Crimes: {stats['totalCrimes']}\n  Solved: {stats['solvedCases']}\n  Pending: {stats['pendingCases']}\n  High Risk Areas: {stats['highRiskAreas']}"}

    if any(w in message for w in ["assault", "attack", "battery"]):
        crimes = db.query(models.Crime).filter(models.Crime.crime_type == "Assault").all()
        if crimes:
            return {"reply": f"Found {len(crimes)} assault cases.\nSolved: {sum(1 for c in crimes if c.status == 'Solved')}"}
        return {"reply": "No assault cases found."}

    if any(w in message for w in ["kidnap", "abduction"]):
        crimes = db.query(models.Crime).filter(models.Crime.crime_type == "Kidnapping").all()
        if crimes:
            return {"reply": f"Found {len(crimes)} kidnapping cases.\nSolved: {sum(1 for c in crimes if c.status == 'Solved')}"}
        return {"reply": "No kidnapping cases found."}

    if any(w in message for w in ["drug", "narcotics"]):
        crimes = db.query(models.Crime).filter(models.Crime.crime_type == "Drug Offense").all()
        if crimes:
            return {"reply": f"Found {len(crimes)} drug offense cases.\nSolved: {sum(1 for c in crimes if c.status == 'Solved')}"}
        return {"reply": "No drug offense cases found."}

    if any(w in message for w in ["monthly"]):
        trends = crud.get_trends(db)
        if trends:
            month_names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
            trend_str = "\n".join([f"  {month_names[t['month']-1]}: {t['count']} cases" for t in trends])
            return {"reply": f"Monthly crime trends:\n{trend_str}"}
        return {"reply": "No trend data available."}

    if any(w in message for w in ["hello", "hi", "hey", "help"]):
        return {"reply": "Hello Inspector! I'm Crime AI Assistant.\n\nI can help you with:\n- Crime statistics & predictions\n- Robbery, theft, murder, assault cases\n- Cyber crime & fraud data\n- Criminal/offender information\n- Crime hotspots & areas\n- Monthly trends\n\nJust ask me anything!"}

    return {"reply": f"I can help with crime analysis. Try asking about:\n- Crime statistics & predictions\n- Specific crime types (robbery, theft, murder)\n- Criminals & offenders\n- Crime hotspots & trends\n\nYour query: \"{payload.get('message', '')}\""}
