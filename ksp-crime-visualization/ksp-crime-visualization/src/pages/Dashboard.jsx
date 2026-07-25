import { useState } from "react";
import DashboardHeader from "../components/Dashboard/DashboardHeader";
import StatCard from "../components/Dashboard/StatCard";
import FilterBar from "../components/Filters/FilterBar";
import CrimeTrendChart from "../components/Charts/CrimeTrendChart";
import CrimeCategoryPie from "../components/Charts/CrimeCategoryPie";
import AreaCrimeBar from "../components/Charts/AreaCrimeBar";
import CrimeTimeline from "../components/Charts/CrimeTimeline";
import CrimeHeatMap from "../components/Map/CrimeHeatMap";
import Loader from "../components/Common/Loader";
import ErrorState from "../components/Common/ErrorState";
import useCrimeData from "../hooks/useCrimeData";
import { getStatistics } from "../services/api";

export default function Dashboard() {
  const [filters, setFilters] = useState({});
  const { data: stats, loading, error, refetch } = useCrimeData(getStatistics, filters);

  return (
    <div className="p-4 lg:p-6 max-w-[1600px] mx-auto">
      <DashboardHeader stats={stats} lastUpdated={stats ? Date.now() : null} />

      <FilterBar onChange={setFilters} />

      {/* KPI row — sourced from GET /api/crime/statistics, never hardcoded */}
      {loading && <Loader label="Loading statistics…" />}
      {!loading && error && <ErrorState message={error} onRetry={refetch} />}
      {!loading && !error && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard label="Total Crimes" value={stats?.totalCrimes} accent="brass" />
          <StatCard label="Solved Cases" value={stats?.solvedCases} accent="teal" />
          <StatCard label="Pending Cases" value={stats?.pendingCases} accent="alert" />
          <StatCard label="High Risk Areas" value={stats?.highRiskAreas} accent="alert" />
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mb-5">
        <CrimeTrendChart filters={filters} />
        <CrimeCategoryPie filters={filters} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mb-5">
        <AreaCrimeBar filters={filters} />
        <CrimeTimeline filters={filters} />
      </div>

      <CrimeHeatMap filters={filters} />
    </div>
  );
}
