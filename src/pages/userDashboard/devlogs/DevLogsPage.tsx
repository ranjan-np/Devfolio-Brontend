import { Funnel, Plus, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import DevLogSnippet from "@/features/devlogs/components/DevLogSnippet";
import { getMyDevLogs } from "@/features/devlogs/services/devlogs.service";

function DevLogs() {
  const [allLogs, setAllLogs] = useState([]);
  const [filteredLogs, setFilteredLogs] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTag, setSelectedTag] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date");

  useEffect(() => {
    const retriveLogs = async () => {
      const response = await getMyDevLogs();
      setAllLogs(response);
      setFilteredLogs(response);
    };
    retriveLogs();
  }, []);

  useEffect(() => {
    let logs = [...allLogs];

    // Search
    if (searchTerm.trim()) {
      logs = logs.filter(
        (log) =>
          log.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          log.content.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    if (selectedTag !== "all") {
      logs = logs.filter((log) => log.tags.includes(selectedTag));
    }

    // Status filter
    if (statusFilter !== "all") {
      logs = logs.filter((log) =>
        statusFilter === "published"
          ? log.published === true
          : log.published === false,
      );
    }

    // Sorting
    if (sortBy === "title") {
      logs.sort((a, b) => a.title.localeCompare(b.title));
    }

    if (sortBy === "date") {
      logs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    if (sortBy === "views") {
      logs.sort((a, b) => b.views - a.views);
    }

    setFilteredLogs(logs);
  }, [searchTerm, selectedTag, statusFilter, sortBy, allLogs]);

  return (
    <div className="bg-background-base-light dark:bg-background-base-dark text-text-base-light dark:text-text-base-dark flex h-full flex-col overflow-auto p-2">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="flex gap-1 text-4xl font-bold">
            <span>DevLogs</span>
          </h1>
          <p className="text-text-secondary-base-light dark:text-text-secondary-base-dark my-1">
            Document your learning journey and share your insights
          </p>
        </div>
        <div>
          <Link to={"/dashboard/newdevlog"}>
            <button className="bg-primary-base-light hover:bg-secondary-base-light text-text-base-dark hover:text-text-base-light dark:bg-primary-base-dark dark:hover:bg-secondary-base-dark dark:text-text-base-dark dark:hover:text-text-base-light flex w-full gap-2 rounded px-6 py-4 transition-all duration-200">
              <Plus /> New Dev&nbsp;Log
            </button>
          </Link>
        </div>
      </div>

      <div className="bg-surface-base-light dark:bg-surface-base-dark shadow-secondary-base-light dark:border-surface-2-base-dark my-5 flex gap-5 rounded-md border border-transparent p-6 shadow-md transition-all duration-300 hover:shadow-lg dark:shadow-none dark:hover:shadow-none">
        <div className="relative flex-1">
          <div className="absolute top-[25%] left-2">
            <Search size={20} />
          </div>
          <input
            type="text"
            placeholder="Search dev logs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="outline-primary-base-light dark:outline-primary-base-dark bg-surface-2-base-light dark:bg-surface-2-base-dark w-full rounded px-2 py-1 pl-8 transition-all duration-200"
          />
        </div>
        {/* <div className="bg-surface-2-base-light dark:bg-surface-2-base-dark flex w-fit items-center gap-2 rounded px-2 py-1 transition-all duration-200">
          <div>
            <Funnel size={15} />
          </div>
          <select
            name=""
            id=""
            value={selectedTag}
            onChange={(e) => setSelectedTag(e.target.value)}
            className="transition-all duration-200 outline-none"
          >
            <option value="all" className="">
              All tags
            </option>
            <option value="HTML" className="">
              HTML
            </option>
            <option value="CSS" className="">
              CSS
            </option>
            <option value="JS" className="">
              JS
            </option>
            <option value="React" className="">
              React
            </option>
          </select>
        </div> */}
        {/* <div className="bg-surface-2-base-light dark:bg-surface-2-base-dark flex w-fit items-center rounded px-2 py-1 transition-all duration-200">
          <select
            name=""
            id=""
            value={sortBy}
            className="transition-all duration-200 outline-none"
          >
            <option value="date" className="">
              Date
            </option>
            <option value="views" className="">
              Views
            </option>
            <option value="title" className="">
              Title
            </option>
          </select>
        </div> */}
      </div>

      {/* <div>
        <div className="bg-surface-2-base-light dark:bg-surface-base-dark my-2 flex w-fit gap-2 rounded p-2">
          <button
            onClick={() => setStatusFilter("all")}
            className={`${statusFilter == "all" && "bg-surface-base-light dark:bg-surface-2-base-dark"} cursor-pointer rounded px-1 py-0.5`}
          >
            All Logs
          </button>
          <button
            onClick={() => setStatusFilter("published")}
            className={`${statusFilter == "published" && "bg-surface-base-light dark:bg-surface-2-base-dark"} cursor-pointer rounded px-1 py-0.5`}
          >
            Published
          </button>
          <button
            onClick={() => setStatusFilter("draft")}
            className={`${statusFilter == "draft" && "bg-surface-base-light dark:bg-surface-2-base-dark"} cursor-pointer rounded px-1 py-0.5`}
          >
            Drafts
          </button>
        </div>
      </div> */}

      <div className="">
        <DevLogSnippet currentLogs={filteredLogs} />
      </div>
    </div>
  );
}
export default DevLogs;
