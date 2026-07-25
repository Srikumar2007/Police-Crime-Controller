import MainLayout from "../layouts/MainLayout";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import DashboardCards from "../components/dashboard/DashboardCards";
import CrimeChart from "../components/dashboard/CrimeChart";
import CrimeStats from "../components/dashboard/CrimeStats";
import RecentCrimes from "../components/dashboard/RecentCrimes";
import LiveActivity from "../components/dashboard/LiveActivity";
import MostWanted from "../components/dashboard/MostWanted";
import ActivityTimeline from "../components/dashboard/ActivityTimeline";
import TopLocations from "../components/dashboard/TopLocations";
import QuickActions from "../components/dashboard/QuickActions";

import { useCrimeStats, useCrimeTrends, useCrimeCategories, useCrimeAreas } from "../hooks/useCrime";

function Dashboard() {
  const { stats } = useCrimeStats();
  const { trends } = useCrimeTrends();
  const { categories } = useCrimeCategories();
  const { areas } = useCrimeAreas();

  return (
    <MainLayout>
      <DashboardHeader />
      <DashboardCards stats={stats} />
      <div className="grid xl:grid-cols-2 gap-6 mt-8">
        <CrimeChart trends={trends} />
        <CrimeStats categories={categories} />
      </div>
      <div className="grid xl:grid-cols-3 gap-6 mt-8">
        <div className="xl:col-span-2">
          <RecentCrimes />
        </div>
        <LiveActivity />
      </div>
      <div className="grid xl:grid-cols-3 gap-6 mt-8">
        <MostWanted />
        <ActivityTimeline />
        <TopLocations areas={areas} />
      </div>
      <div className="mt-8">
        <QuickActions />
      </div>
    </MainLayout>
  );
}

export default Dashboard;
