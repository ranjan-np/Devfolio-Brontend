import { useEffect, useState } from "react";
import axios from "axios";

import { sectionRegistry } from "@/features/portfolio/renderer/components/SectionRegistry";
import { useAuthStore } from "@/features/auth/store/authStore";

interface SectionConfig {
  type: string;
  visible: boolean;
  order: number;
}

interface PortfolioConfig {
  sections: SectionConfig[];
}

const PrivatePortfolioPage = () => {
  const user = useAuthStore((s) => s.user);

  const [data, setData] = useState<any>(null);
  const [config, setConfig] = useState<PortfolioConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user?.username) return;
    const fetchPortfolio = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/portfolio/${user.username}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        const portfolio = res.data;

        setData({
          ...(portfolio.profile || {}),
          skills: portfolio.skills || [],
          projects: portfolio.projects || [],
        });

        setConfig(portfolio.config ?? { sections: [] });
      } catch (err) {
        setError("Failed to load your portfolio.");
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolio();
  }, [user]);

  if (loading || !user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-screen items-center justify-center text-red-500">
        {error}
      </div>
    );
  }

  if (!config?.sections?.length) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p>You haven’t built your portfolio yet.</p>
      </div>
    );
  }

  return (
    <div className="bg-background-base-light dark:bg-background-base-dark overflow-auto">
      {config.sections
        .filter((section) => section.visible)
        .sort((a, b) => a.order - b.order)
        .map((section) => {
          const Component = sectionRegistry[section.type];
          if (!Component) return null;

          return <Component key={section.type} data={data} />;
        })}
    </div>
  );
};

export default PrivatePortfolioPage;
