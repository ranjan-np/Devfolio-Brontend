import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import ActivityStatsCardCollection from "@/components/dashboard/collections/ActivityStatsCardCollection";
import ActivityCardCollection from "@/components/dashboard/collections/ActivityCardCollection";
import QuickActionCardCollection from "@/components/dashboard/collections/QuickActionCardCollection";
import {
  getDevLogsCount,
  getRecentDevLogs,
  getRecentSnippets,
  getSnippetsCount,
  getDashboardProgress,
} from "@/features/userDashboard/services/userDashboard.service";
import ActivityHeatmap, {
  type HeatmapDay,
} from "@/components/dashboard/cards/HeatmapCard";
import Toast from "@/components/feedback/Toast";

function Dashboard() {
  useEffect(() => {
    document.title = "Dashboard";
  }, []);

  const location = useLocation();
  const [toast, setToast] = useState({
    show: !!location.state?.toast,
    message: location.state?.toast ?? "",
  });
  const [userName, setUserName] = useState<string>("");

  // Dashboard stats
  const [devLogsCount, setDevLogsCount] = useState<number>(0);
  const [snippetsCount, setSnippetsCount] = useState<number>(0);
  const [portfolioViews, setPortfolioViews] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);

  const [heatmapData, setHeatmapData] = useState<HeatmapDay[]>([]);

  const [recentDevLogs, setRecentDevLogs] = useState([]);
  const [recentSnippets, setRecentSnippets] = useState([]);

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const email = location.state?.userName;
    if (email) setUserName(email.split("@")[0]);

    const fetchDashboardData = async () => {
      try {
        setLoading(true);

        const [devLogsCount, snippetsCount] = await Promise.all([
          getDevLogsCount(),
          getSnippetsCount(),
        ]);

        setDevLogsCount(devLogsCount);
        setSnippetsCount(snippetsCount);

        const progress = await getDashboardProgress();
        setHeatmapData(progress.heatmap);

        const [recentLogs, recentSnips] = await Promise.all([
          getRecentDevLogs(),
          getRecentSnippets(),
        ]);

        setRecentDevLogs(recentLogs);
        setRecentSnippets(recentSnips);

        setPortfolioViews(0);

        setStreak(computeStreak(recentLogs));
      } catch (err: any) {
        if (err.response?.status === 429) {
          setError("Too many requests. Please wait a moment and try again.");
        } else {
          setError("Failed to load dashboard data.");
          console.error(err);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [location.state?.userName]);

  const computeStreak = (logs: any[]) => {
    if (!logs || logs.length === 0) return 0;

    const sorted = [...logs].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );

    let streakCount = 0;
    let lastDate = new Date();

    for (const log of sorted) {
      const logDate = new Date(log.createdAt);
      const diffDays = Math.floor(
        (lastDate.getTime() - logDate.getTime()) / (1000 * 60 * 60 * 24),
      );

      if (diffDays === 0 || diffDays === 1) {
        streakCount++;
        lastDate = logDate;
      } else {
        break;
      }
    }

    return streakCount;
  };

  if (loading) {
    return (
      <div className="bg-surface-base-light dark:bg-surface-base-dark flex h-full items-center justify-center">
        <div className="flex items-center justify-center p-8">
          <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-blue-500"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-surface-base-light dark:bg-surface-2-base-dark flex h-full items-center justify-center text-red-500">
        {error}
      </div>
    );
  }

  return (
    <div className="bg-background-base-light dark:bg-background-base-dark text-text-base-light dark:text-text-base-dark flex h-full flex-col overflow-auto p-2">
      <div>
        <h1 className="flex gap-1 text-4xl font-bold">
          <span>Welcome back, Developer!!</span>
          <span>&#10086;</span>
        </h1>
        <p className="text-text-secondary-base-light dark:text-text-secondary-base-dark my-1">
          {/* Here's what's happening with your developer journey today... */}
          Every developer has a story. This is where your's shines...
        </p>
      </div>

      <div>
        <ActivityStatsCardCollection
          devLogsCount={devLogsCount}
          snippetsCount={snippetsCount}
          portfolioViews={portfolioViews}
          streak={streak}
        />
      </div>

      <div>
        <ActivityHeatmap data={heatmapData} />
      </div>

      <div>
        <ActivityCardCollection
          recentDevLogs={recentDevLogs}
          recentSnippets={recentSnippets}
        />
      </div>

      <div className="bg-surface-base-light dark:bg-surface-base-dark shadow-secondary-base-light dark:border-surface-2-base-dark rounded-md border border-transparent p-5 shadow-md transition-all duration-300 hover:shadow-lg dark:shadow-none dark:hover:shadow-none">
        <div>
          <div className="text-2xl font-semibold">Quick Actions</div>
          <div className="text-sm">Jump into most common tasks</div>
        </div>
        <div>
          <QuickActionCardCollection />
        </div>
      </div>
      {toast.show && <Toast message={toast.message} />}
    </div>
  );
}

export default Dashboard;
