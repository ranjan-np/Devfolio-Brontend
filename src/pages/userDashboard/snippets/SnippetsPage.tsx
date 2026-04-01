import { Funnel, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import CodeSnippetsSnippet from "@/features/snippets/components/CodeSnippetCard";
import { getMySnippets } from "@/features/snippets/services/snippets.service";

function CodeSnippets() {
  const [allSnippets, setAllSnippets] = useState([]);
  const [filteredSnippets, setFilteredSnippets] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("all");
  const [sortBy, setSortBy] = useState("date");

  useEffect(() => {
    const retrieveSnippets = async () => {
      const res = await getMySnippets();
      setAllSnippets(res);
      setFilteredSnippets(res);
    };
    retrieveSnippets();
  }, []);

  useEffect(() => {
    let snippets = [...allSnippets];

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      snippets = snippets.filter(
        (s) =>
          s.title.toLowerCase().includes(term) ||
          s.code.toLowerCase().includes(term) ||
          s.tags.some((tag) => tag.toLowerCase().includes(term)),
      );
    }

    if (selectedLanguage !== "all") {
      snippets = snippets.filter(
        (s) => s.language.toLowerCase() === selectedLanguage.toLowerCase(),
      );
    }

    if (sortBy === "title") {
      snippets.sort((a, b) => a.title.localeCompare(b.title));
    }

    if (sortBy === "date") {
      snippets.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    }

    setFilteredSnippets(snippets);
  }, [searchTerm, selectedLanguage, sortBy, allSnippets]);

  return (
    <div className="bg-background-base-light dark:bg-background-base-dark text-text-base-light dark:text-text-base-dark flex h-full flex-col overflow-auto p-2">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="flex gap-1 text-4xl font-bold">
            <span>Code Snippets</span>
          </h1>
          <p className="text-text-secondary-base-light dark:text-text-secondary-base-dark my-1">
            Save and organize your reusable code snippets
          </p>
        </div>
        <div>
          <Link to={"/dashboard/newsnippet"}>
            <button className="bg-primary-base-light hover:bg-secondary-base-light text-text-base-dark hover:text-text-base-light dark:bg-primary-base-dark dark:hover:bg-secondary-base-dark dark:text-text-base-dark dark:hover:text-text-base-light w-full rounded px-6 py-4 transition-all duration-200">
              + New Snippets
            </button>
          </Link>
        </div>
      </div>

      <div className="bg-surface-base-light dark:bg-surface-base-dark shadow-secondary-base-light dark:border-surface-2-base-dark my-5 flex gap-5 rounded p-6">
        <div className="relative flex-1">
          <div className="absolute top-[25%] left-2">
            <Search size={20} />
          </div>
          <input
            type="text"
            placeholder="Search Snippets..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-surface-2-base-light dark:bg-surface-2-base-dark outline-primary-base-light dark:outline-primary-base-dark w-full rounded px-2 py-1 pl-8 transition-all duration-200"
          />
        </div>

        {/* <div className="bg-surface-2-base-light dark:bg-surface-2-base-dark flex w-fit items-center gap-2 rounded px-2 py-1 transition-all duration-200">
          <div>
            <Funnel size={15} />
          </div>
          <select
            name=""
            id=""
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
            className="transition-all duration-200 outline-none"
          >
            <option value="all">All Languages</option>
            <option value="javascript">JavaScript</option>
            <option value="typescript">TypeScript</option>
            <option value="react">React</option>
            <option value="css">CSS</option>
          </select>
        </div> */}

        {/* <div className="bg-surface-2-base-light dark:bg-surface-2-base-dark flex w-fit items-center rounded px-2 py-1 transition-all duration-200">
          <select
            name=""
            id=""
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="transition-all duration-200 outline-none"
          >
            <option value="date">Date</option>
            <option value="title">Title</option>
          </select>
        </div> */}
      </div>

      {/* <div>
        <div className="bg-surface-2-base-light dark:bg-surface-base-dark my-2 flex w-fit gap-2 rounded p-2">
          <button className="bg-surface-base-light dark:bg-surface-2-base-dark cursor-pointer rounded px-1 py-0.5">
            All Snippets
          </button>
          <button className="cursor-pointer rounded px-1 py-0.5">Stared</button>
          <button className="cursor-pointer rounded px-1 py-0.5">Recent</button>
        </div>
      </div> */}

      <div>
        <CodeSnippetsSnippet currentSnippets={filteredSnippets} />
      </div>
    </div>
  );
}
export default CodeSnippets;
