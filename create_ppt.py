from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE
from pptx.oxml.ns import qn

prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)

# ─── Colors ───
WHITE      = RGBColor(255, 255, 255)
BLACK      = RGBColor(0, 0, 0)
DARK       = RGBColor(30, 30, 30)
GRAY       = RGBColor(120, 120, 120)
LIGHT_GRAY = RGBColor(200, 200, 200)
ACCENT     = RGBColor(0, 102, 204)
DARK_ACCENT = RGBColor(0, 70, 150)
RED        = RGBColor(220, 50, 50)
BG         = RGBColor(245, 245, 245)
CARD_BG    = RGBColor(240, 240, 240)

def set_slide_bg(slide, color=WHITE):
    bg = slide.background
    fill = bg.fill
    fill.solid()
    fill.fore_color.rgb = color

def add_shape(slide, left, top, width, height, fill_color, line_color=None):
    shape = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, left, top, width, height)
    shape.fill.solid()
    shape.fill.fore_color.rgb = fill_color
    if line_color:
        shape.line.color.rgb = line_color
    else:
        shape.line.fill.background()
    return shape

def add_rounded_rect(slide, left, top, width, height, fill_color, line_color=None):
    shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, height)
    shape.fill.solid()
    shape.fill.fore_color.rgb = fill_color
    if line_color:
        shape.line.color.rgb = line_color
    else:
        shape.line.fill.background()
    return shape

def add_textbox(slide, left, top, width, height, text, font_size=18, color=BLACK, bold=False, align=PP_ALIGN.LEFT, font_name="Calibri"):
    txBox = slide.shapes.add_textbox(left, top, width, height)
    tf = txBox.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = text
    p.font.size = Pt(font_size)
    p.font.color.rgb = color
    p.font.bold = bold
    p.font.name = font_name
    p.alignment = align
    return txBox

def add_multiline_textbox(slide, left, top, width, height, lines, font_size=16, color=BLACK, bold=False, align=PP_ALIGN.LEFT, font_name="Calibri", line_spacing=1.2):
    txBox = slide.shapes.add_textbox(left, top, width, height)
    tf = txBox.text_frame
    tf.word_wrap = True
    for i, line in enumerate(lines):
        if i == 0:
            p = tf.paragraphs[0]
        else:
            p = tf.add_paragraph()
        p.text = line
        p.font.size = Pt(font_size)
        p.font.color.rgb = color
        p.font.bold = bold
        p.font.name = font_name
        p.alignment = align
        p.space_after = Pt(4)
    return txBox

def add_circle(slide, left, top, size, fill_color, text="", font_size=14, font_color=WHITE):
    shape = slide.shapes.add_shape(MSO_SHAPE.OVAL, left, top, size, size)
    shape.fill.solid()
    shape.fill.fore_color.rgb = fill_color
    shape.line.fill.background()
    if text:
        tf = shape.text_frame
        tf.word_wrap = False
        p = tf.paragraphs[0]
        p.text = text
        p.font.size = Pt(font_size)
        p.font.color.rgb = font_color
        p.font.bold = True
        p.alignment = PP_ALIGN.CENTER
    return shape

# ═══════════════════════════════════════════════════════════════
# SLIDE 1 – Title
# ═══════════════════════════════════════════════════════════════
s = prs.slides.add_slide(prs.slide_layouts[6])
set_slide_bg(s)

# Top accent bar
add_shape(s, Inches(0), Inches(0), Inches(13.333), Inches(0.08), DARK_ACCENT)

# Team name top right
add_textbox(s, Inches(8), Inches(0.3), Inches(5), Inches(0.5),
            "TEAM NAME", 14, GRAY, False, PP_ALIGN.RIGHT)
add_textbox(s, Inches(8), Inches(0.7), Inches(5), Inches(0.5),
            "Srikumar", 16, DARK, True, PP_ALIGN.RIGHT)

# Domain tag
add_rounded_rect(s, Inches(0.8), Inches(1.5), Inches(2.5), Inches(0.5), ACCENT)
add_textbox(s, Inches(0.8), Inches(1.5), Inches(2.5), Inches(0.5),
            "GOVTECH / PUBLIC SAFETY", 12, WHITE, True, PP_ALIGN.CENTER)

# Main title
add_textbox(s, Inches(0.8), Inches(2.5), Inches(11.5), Inches(1.5),
            "Crime Investigation System", 54, DARK, True, PP_ALIGN.LEFT)

# Subtitle
add_textbox(s, Inches(0.8), Inches(4.0), Inches(11.5), Inches(0.8),
            "AI-Powered Crime Management, Search & Analytics Platform", 24, GRAY, False, PP_ALIGN.LEFT)

# Bottom bar
add_shape(s, Inches(0), Inches(7.0), Inches(13.333), Inches(0.5), ACCENT)
add_textbox(s, Inches(0.5), Inches(7.05), Inches(12), Inches(0.4),
            "PEC Hacks 3.0  |  Karnataka State Police  |  Bangalore", 12, WHITE, False, PP_ALIGN.LEFT)

# Project domain label
add_textbox(s, Inches(0.8), Inches(5.0), Inches(11.5), Inches(0.5),
            "Problem Domain:  Government Technology · Public Safety · Law Enforcement", 16, DARK, False, PP_ALIGN.LEFT)

# ═══════════════════════════════════════════════════════════════
# SLIDE 2 – Problem Statement
# ═══════════════════════════════════════════════════════════════
s = prs.slides.add_slide(prs.slide_layouts[6])
set_slide_bg(s)

add_shape(s, Inches(0), Inches(0), Inches(13.333), Inches(0.08), DARK_ACCENT)
add_textbox(s, Inches(0.8), Inches(0.4), Inches(5), Inches(0.6),
            "PROBLEM STATEMENT", 28, DARK_ACCENT, True)

# Problem description box
add_rounded_rect(s, Inches(0.8), Inches(1.3), Inches(11.5), Inches(1.5), CARD_BG)
add_textbox(s, Inches(1.2), Inches(1.5), Inches(10.7), Inches(1.1),
            "Law enforcement agencies in India rely on paper registers, spreadsheets, and siloed systems to manage crime records. "
            "This leads to slow case retrieval, inability to spot crime patterns, no cross-station data sharing, and hours of "
            "manual work for investigators. There is no AI-powered tool that lets officers search or analyze crime data in plain English.",
            16, DARK)

# Problem points
problems = [
    ("01", "Manual Records", "Paper registers & Excel sheets still\nused across most police stations"),
    ("02", "No Quick Search", "Finding a specific case takes\nhours of manual lookup"),
    ("03", "Blind to Patterns", "Crime hotspots & trends are\ninvisible to officers"),
    ("04", "Data Silos", "Each station has separate\nrecords — no sharing or centralization"),
    ("05", "No AI Assistance", "Investigators have no tool to ask\nquestions in natural language"),
]

for i, (num, title, desc) in enumerate(problems):
    x = Inches(0.5 + i * 2.55)
    y = Inches(3.3)
    add_rounded_rect(s, x, y, Inches(2.35), Inches(3.5), CARD_BG)
    add_circle(s, x + Inches(0.8), y + Inches(0.3), Inches(0.7), ACCENT, num, 18, WHITE)
    add_textbox(s, x + Inches(0.15), y + Inches(1.3), Inches(2.05), Inches(0.5),
                title, 16, DARK, True, PP_ALIGN.CENTER)
    add_textbox(s, x + Inches(0.15), y + Inches(1.9), Inches(2.05), Inches(1.2),
                desc, 12, GRAY, False, PP_ALIGN.CENTER)

# ═══════════════════════════════════════════════════════════════
# SLIDE 3 – Solution
# ═══════════════════════════════════════════════════════════════
s = prs.slides.add_slide(prs.slide_layouts[6])
set_slide_bg(s)

add_shape(s, Inches(0), Inches(0), Inches(13.333), Inches(0.08), DARK_ACCENT)
add_textbox(s, Inches(0.8), Inches(0.4), Inches(5), Inches(0.6),
            "SOLUTION", 28, DARK_ACCENT, True)

# Main description
add_textbox(s, Inches(0.8), Inches(1.2), Inches(11.5), Inches(0.8),
            "A centralized AI-powered platform that digitizes crime records, enables natural language search, "
            "provides real-time analytics, and connects police stations across the state.",
            16, DARK)

# Solution pillars
solutions = [
    ("01", "Centralized\nDatabase", "All crime records in one\nMySQL database shared\nacross police stations"),
    ("02", "RESTful API\nGateway", "FastAPI backend with\nJWT auth, CRUD ops,\nand Swagger docs"),
    ("03", "AI Chatbot", "Ask questions like\n\"Show theft cases in\nChennai\" in plain English"),
    ("04", "RAG Pipeline", "AI searches real records\nbefore answering — no\nhallucinations, only facts"),
    ("05", "Live\nDashboard", "Real-time crime stats,\nhotspot maps, and\nmonthly trend charts"),
]

for i, (num, title, desc) in enumerate(solutions):
    x = Inches(0.5 + i * 2.55)
    y = Inches(2.3)
    add_rounded_rect(s, x, y, Inches(2.35), Inches(4.5), CARD_BG)
    add_circle(s, x + Inches(0.8), y + Inches(0.3), Inches(0.7), ACCENT, num, 18, WHITE)
    add_textbox(s, x + Inches(0.15), y + Inches(1.2), Inches(2.05), Inches(0.9),
                title, 16, DARK, True, PP_ALIGN.CENTER)
    add_textbox(s, x + Inches(0.15), y + Inches(2.3), Inches(2.05), Inches(1.8),
                desc, 12, GRAY, False, PP_ALIGN.CENTER)

# ═══════════════════════════════════════════════════════════════
# SLIDE 4 – Dependencies & Showstopper
# ═══════════════════════════════════════════════════════════════
s = prs.slides.add_slide(prs.slide_layouts[6])
set_slide_bg(s)

add_shape(s, Inches(0), Inches(0), Inches(13.333), Inches(0.08), DARK_ACCENT)
add_textbox(s, Inches(0.8), Inches(0.4), Inches(5), Inches(0.6),
            "DEPENDENCIES & SHOWSTOPPER", 28, DARK_ACCENT, True)

deps = [
    ("01", "MySQL Database", "Running MySQL Server 9.7\nCrime database schema created\nTables: victim, offender, crime, evidence, location, police_station, users"),
    ("02", "FastAPI Backend", "Python 3.13 + FastAPI\n15+ API endpoints built\nJWT authentication implemented"),
    ("03", "Frontend Dashboard", "React + Vite dashboard\nRecharts for 5 chart types\nLeaflet for hotspot heatmap"),
    ("04", "AI / RAG Pipeline", "LLM integration pending\nFAISS vector store pending\nEmbedding generation pending"),
]

for i, (num, title, desc) in enumerate(deps):
    x = Inches(0.5 + i * 3.2)
    y = Inches(1.5)
    add_rounded_rect(s, x, y, Inches(2.9), Inches(5.0), CARD_BG)
    add_circle(s, x + Inches(1.0), y + Inches(0.3), Inches(0.7), ACCENT if i < 3 else RED, num, 18, WHITE)
    add_textbox(s, x + Inches(0.2), y + Inches(1.3), Inches(2.5), Inches(0.6),
                title, 18, DARK, True, PP_ALIGN.CENTER)
    add_textbox(s, x + Inches(0.2), y + Inches(2.2), Inches(2.5), Inches(2.5),
                desc, 13, GRAY, False, PP_ALIGN.CENTER)
    # Status tag
    status = "COMPLETED" if i < 3 else "IN PROGRESS"
    status_color = RGBColor(0, 150, 80) if i < 3 else RGBColor(220, 150, 0)
    add_rounded_rect(s, x + Inches(0.4), y + Inches(4.2), Inches(2.1), Inches(0.4), status_color)
    add_textbox(s, x + Inches(0.4), y + Inches(4.2), Inches(2.1), Inches(0.4),
                status, 10, WHITE, True, PP_ALIGN.CENTER)

# ═══════════════════════════════════════════════════════════════
# SLIDE 5 – Additional Info (Architecture + Stats)
# ═══════════════════════════════════════════════════════════════
s = prs.slides.add_slide(prs.slide_layouts[6])
set_slide_bg(s)

add_shape(s, Inches(0), Inches(0), Inches(13.333), Inches(0.08), DARK_ACCENT)
add_textbox(s, Inches(0.8), Inches(0.4), Inches(5), Inches(0.6),
            "ADDITIONAL INFO", 28, DARK_ACCENT, True)

# Left - Architecture description
add_textbox(s, Inches(0.8), Inches(1.2), Inches(7), Inches(0.5),
            "SYSTEM ARCHITECTURE", 18, DARK, True)

arch_lines = [
    "The Crime Investigation System follows a 3-tier architecture:",
    "",
    "Frontend Layer: React + Vite dashboard with Recharts visualizations",
    "  and Leaflet maps. Connects to backend via Axios HTTP client.",
    "",
    "Backend Layer: FastAPI server with SQLAlchemy ORM, JWT auth,",
    "  and 15+ RESTful API endpoints for crime, victim, offender CRUD.",
    "",
    "Database Layer: MySQL 9.7 with 9 tables (victim, offender, crime,",
    "  evidence, location, police_station, vehicle, phone, users).",
    "",
    "AI Layer (In Progress): RAG pipeline using FAISS vector store",
    "  + LLM for natural language querying of crime records.",
]
add_multiline_textbox(s, Inches(0.8), Inches(1.8), Inches(7), Inches(4.5),
                      arch_lines, 13, GRAY)

# Right - Stats boxes
stats_data = [
    ("15+", "API Endpoints"),
    ("9", "Database Tables"),
    ("5", "Chart Types"),
    ("3", "Architecture Tiers"),
]

for i, (num, label) in enumerate(stats_data):
    col = i % 2
    row = i // 2
    x = Inches(8.5 + col * 2.3)
    y = Inches(1.5 + row * 2.5)
    add_rounded_rect(s, x, y, Inches(2.1), Inches(2.0), ACCENT)
    add_textbox(s, x, y + Inches(0.3), Inches(2.1), Inches(0.7),
                num, 40, WHITE, True, PP_ALIGN.CENTER)
    add_textbox(s, x, y + Inches(1.1), Inches(2.1), Inches(0.5),
                label, 14, WHITE, False, PP_ALIGN.CENTER)

# Tech tags at bottom
tags = ["FastAPI", "MySQL", "React", "SQLAlchemy", "JWT", "Recharts", "Leaflet", "RAG"]
for i, tag in enumerate(tags):
    x = Inches(0.5 + i * 1.6)
    add_rounded_rect(s, x, Inches(6.5), Inches(1.4), Inches(0.5), CARD_BG)
    add_textbox(s, x, Inches(6.5), Inches(1.4), Inches(0.5),
                tag, 11, DARK, False, PP_ALIGN.CENTER)

# ═══════════════════════════════════════════════════════════════
# SLIDE 6 – Tech Stack
# ═══════════════════════════════════════════════════════════════
s = prs.slides.add_slide(prs.slide_layouts[6])
set_slide_bg(s)

add_shape(s, Inches(0), Inches(0), Inches(13.333), Inches(0.08), DARK_ACCENT)
add_textbox(s, Inches(0.8), Inches(0.4), Inches(5), Inches(0.6),
            "TECH STACK", 28, DARK_ACCENT, True)

# Description
add_textbox(s, Inches(0.8), Inches(1.1), Inches(11.5), Inches(0.5),
            "Modern, scalable technology stack for rapid development and deployment",
            14, GRAY)

techs = [
    ("Backend Framework", "FastAPI", "Python 3.13 | ASGI | Auto docs | High performance"),
    ("Database", "MySQL 9.7", "Relational | ACID | Primary data store"),
    ("ORM", "SQLAlchemy 2.0", "Python ORM | Relationship mapping | Query builder"),
    ("Authentication", "JWT + bcrypt", "Token-based | Password hashing | Role management"),
    ("Frontend", "React + Vite", "Component-based | Fast HMR | Tailwind CSS"),
    ("Charts & Maps", "Recharts + Leaflet", "Interactive charts | Heatmaps | Geo-spatial data"),
    ("AI (In Progress)", "LLM + FAISS", "RAG pipeline | Vector search | NLP queries"),
    ("Version Control", "Git + GitHub", "Source control | Collaboration | CI/CD ready"),
    ("API Client", "Axios", "HTTP client | Interceptors | Auth token management"),
    ("Dev Server", "Uvicorn", "ASGI server | Hot reload | Production ready"),
]

for i, (title, tech, desc) in enumerate(techs):
    col = i % 5
    row = i // 5
    x = Inches(0.5 + col * 2.55)
    y = Inches(1.8 + row * 2.7)
    add_rounded_rect(s, x, y, Inches(2.35), Inches(2.3), CARD_BG)
    add_shape(s, x, y, Inches(2.35), Inches(0.06), ACCENT)
    add_textbox(s, x + Inches(0.15), y + Inches(0.25), Inches(2.05), Inches(0.4),
                title, 11, GRAY, False, PP_ALIGN.CENTER)
    add_textbox(s, x + Inches(0.15), y + Inches(0.7), Inches(2.05), Inches(0.5),
                tech, 18, DARK, True, PP_ALIGN.CENTER)
    add_textbox(s, x + Inches(0.15), y + Inches(1.3), Inches(2.05), Inches(0.8),
                desc, 10, GRAY, False, PP_ALIGN.CENTER)

# ═══════════════════════════════════════════════════════════════
# SLIDE 7 – Team
# ═══════════════════════════════════════════════════════════════
s = prs.slides.add_slide(prs.slide_layouts[6])
set_slide_bg(s)

add_shape(s, Inches(0), Inches(0), Inches(13.333), Inches(0.08), DARK_ACCENT)
add_textbox(s, Inches(0.8), Inches(0.4), Inches(5), Inches(0.6),
            "TEAM", 28, DARK_ACCENT, True)

# Team name
add_rounded_rect(s, Inches(3.5), Inches(0.9), Inches(6), Inches(0.5), ACCENT)
add_textbox(s, Inches(3.5), Inches(0.9), Inches(6), Inches(0.5),
            "TEAM SRIKUMAR", 16, WHITE, True, PP_ALIGN.CENTER)

members = [
    ("Praveen Kumar", "Team Lead + AI Integration",
     "• Project Planning & Architecture\n• System & Tech Stack Design\n• AI Chatbot & Prompt Engineering\n• LLM Integration (OpenAI/Gemini)\n• RAG Pipeline Setup (FAISS + LLM)\n• Team Coordination & Code Review",
     "Male", "KCC"),
    ("Srikumar", "Backend Developer",
     "• FastAPI Backend (15+ API endpoints)\n• JWT Authentication System\n• MySQL Database Schema (9 tables)\n• CRUD: Crime, Victim, Offender\n• Dashboard Analytics APIs\n• Frontend + Backend + DB Integration\n• GitHub Management",
     "Male", "KCC"),
    ("Pritika", "Frontend Developer",
     "• Login & Dashboard Pages\n• Sidebar Navigation\n• Crime Details & Criminal Profile\n• Chatbot UI Screen\n• Crime Maps Page\n• Responsive Design\n• React + Tailwind CSS + JS",
     "Female", "KCC"),
    ("Naviya", "Visualization + Testing",
     "• Dashboard Charts (Pie, Line, Bar)\n• Heatmap & Timeline Analysis\n• API, UI & AI Testing\n• README & User Manual\n• Final Report & PPT\n• Demo Script & Video\n• Documentation Lead",
     "Female", "KCC"),
    ("Vijayraj", "Machine Learning",
     "• Crime Prediction Model\n• Crime Hotspot Detection\n• Criminal Network Analysis\n• Crime Trend & Weapon Analysis\n• Gender Analysis\n• Explainable AI\n• ML Model Integration",
     "Male", "KCC"),
]

for i, (name, role, skills, gender, college) in enumerate(members):
    col = i % 3
    row = i // 3
    card_w = Inches(4.1)
    card_h = Inches(2.8) if row == 0 else Inches(2.5)
    x = Inches(0.4 + col * 4.3)
    y = Inches(1.5 + row * 3.0)
    
    add_rounded_rect(s, x, y, card_w, card_h if row == 0 else card_h, CARD_BG)
    add_circle(s, x + Inches(0.15), y + Inches(0.2), Inches(0.6), ACCENT, name[0], 20, WHITE)
    add_textbox(s, x + Inches(0.9), y + Inches(0.15), Inches(3.0), Inches(0.4),
                name, 15, DARK, True)
    add_textbox(s, x + Inches(0.9), y + Inches(0.55), Inches(3.0), Inches(0.3),
                role, 10, ACCENT, False)
    add_textbox(s, x + Inches(3.2), y + Inches(0.2), Inches(0.7), Inches(0.3),
                college, 8, GRAY, False, PP_ALIGN.RIGHT)
    add_textbox(s, x + Inches(0.2), y + Inches(0.95), Inches(3.7), Inches(1.7),
                skills, 9, GRAY)

# GitHub link at bottom
add_shape(s, Inches(0), Inches(7.0), Inches(13.333), Inches(0.5), DARK)
add_textbox(s, Inches(0.5), Inches(7.05), Inches(12), Inches(0.4),
            "GitHub: github.com/Srikumar2007/Police-Crime-Controller  |  Built with FastAPI + React + MySQL",
            12, WHITE, False, PP_ALIGN.CENTER)

# ─── Save ───
out = r"C:\Users\sriku\OneDrive\Documents\CRIME BACKEND\PEC_Hacks_Crime_Investigation.pptx"
prs.save(out)
print(f"Saved: {out}")
