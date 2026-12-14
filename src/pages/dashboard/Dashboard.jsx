import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import CriticalBanner from "./components/CriticalBanner";
import StatCard from "./components/StatCard";
import ServiceHealth from "./components/ServiceHealth";
import RecentIncidents from "./components/RecentIncidents";
import { stats, services, incidents } from "./data";
import Service from "./Services"
import "./dashboard.css";

export default function Dashboard() {
  const criticalCount = services.filter((s) => s.status === "Critical").length;

  return (
    <div className="dash-shell d-flex">
      <Sidebar />

      <main className="dash-main flex-grow-1">
        <Topbar />

        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mt-4">
          <div>
            <h1 className="dash-title">Dashboard</h1>
            <p className="dash-subtitle mb-0">Monitor your production systems in real time</p>
          </div>
          <CriticalBanner count={criticalCount} />
        </div>

        <div className="row g-3 mt-1">
          {stats.map((s) => (
            <div key={s.label} className="col-12 col-sm-6 col-xl-3">
              <StatCard {...s} />
            </div>
          ))}
        </div>

        <div className="row g-3 mt-1 pt-4">
          <div className="col-12 col-xl-6">
            <ServiceHealth services={services} />
          </div>
          <div className="col-12 col-xl-6">
            <RecentIncidents incidents={incidents} />
          </div>
        </div>
      </main>
      
    </div>
  );
}
