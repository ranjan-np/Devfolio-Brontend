import { useEffect, useMemo, useState } from "react";

const CELL_SIZE = 11;
const CELL_GAP = 3;
const MONTH_GAP = 6;
const LABEL_SIZE = 9;
const LABEL_COLOR = "#9ca3af";

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const getLevel = (count) => {
  if (!count || count === 0) return "empty";
  if (count < 3) return "level1";
  if (count < 6) return "level2";
  return "level3";
};

const generateFakeData = () => {
  const data = [];
  const end = new Date();
  const start = new Date();
  start.setDate(start.getDate() - 180);
  const cursor = new Date(start);
  while (cursor <= end) {
    if (Math.random() > 0.5)
      data.push({
        date: cursor.toISOString().split("T")[0],
        count: Math.floor(Math.random() * 9) + 1,
      });
    cursor.setDate(cursor.getDate() + 1);
  }
  return data;
};

function ActivityHeatmap({ data: propData }) {
  const data = propData ?? generateFakeData();
  const [isDark, setIsDark] = useState(
    document.documentElement.classList.contains("dark"),
  );

  const COLORS = {
  empty: isDark
    ? "var(--color-surface-2-base-dark)"
    : "var(--color-surface-2-base-light)",
  level1: isDark
    ? "var(--color-secondary-base-dark)"
    : "var(--color-secondary-base-light)",
  level2: isDark
    ? "var(--color-primary-base-dark)"
    : "var(--color-primary-base-light)",
  level3: isDark
    ? "var(--color-accent-2-base-dark)"
    : "var(--color-accent-2-base-light)",
};

  const countMap = useMemo(() => {
    const map = {};
    data.forEach((d) => (map[d.date] = d.count));
    return map;
  }, [data]);

  useEffect(() => {
    const observer = new MutationObserver(() =>
      setIsDark(document.documentElement.classList.contains("dark")),
    );
    observer.observe(document.documentElement, { attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  // Build months as columns of actual days.
  // Walk day by day. Each day goes into row = dayOfWeek (0=Sun).
  // When the month changes, start a new month group and reset the column index.
  const months = useMemo(() => {
    const end = new Date();
    const start = new Date();
    start.setDate(start.getDate() - 180);

    const groups = [];
    let curGroup = null;
    let colIndex = 0;

    const cursor = new Date(start);
    while (cursor <= end) {
      const month = cursor.getMonth();
      const dateStr = cursor.toISOString().split("T")[0];
      const row = cursor.getDay(); // 0 = Sun, 6 = Sat

      // New month → new group, reset column
      if (!curGroup || month !== curGroup.month) {
        colIndex = 0;
        curGroup = { label: MONTH_NAMES[month], month, cols: [] };
        groups.push(curGroup);
      }

      // Start a new column on Sunday (row === 0), or very first day
      if (row === 0 || curGroup.cols.length === 0) {
        curGroup.cols.push([]);
        if (curGroup.cols.length > 1) colIndex++;
      }

      curGroup.cols[curGroup.cols.length - 1].push({
        date: dateStr,
        count: countMap[dateStr] ?? 0,
        row,
      });

      cursor.setDate(cursor.getDate() + 1);
    }

    return groups;
  }, [countMap]);

  const STEP = CELL_SIZE + CELL_GAP;
  const MONTH_LABEL_H = 16;
  const svgHeight = MONTH_LABEL_H + 7 * STEP - CELL_GAP;

  const totalWidth = useMemo(() => {
    let w = 0;
    months.forEach((m, i) => {
      w += m.cols.length * STEP;
      if (i < months.length - 1) w += MONTH_GAP;
    });
    return w + 2;
  }, [months]);

  let xCursor = 0;
  const monthRenders = months.map((month, mi) => {
    const monthX = xCursor;
    const el = (
      <g key={mi}>
        <text
          x={monthX}
          y={MONTH_LABEL_H - 5}
          fontSize={LABEL_SIZE}
          fill={LABEL_COLOR}
          fontFamily="inherit"
          fontWeight="500"
        >
          {month.label}
        </text>
        {month.cols.map((col, ci) =>
          col.map((day) => (
            <rect
              key={day.date}
              x={monthX + ci * STEP}
              y={MONTH_LABEL_H + day.row * STEP}
              width={CELL_SIZE}
              height={CELL_SIZE}
              rx={2}
              ry={2}
              fill={COLORS[getLevel(day.count)]}
            />
          )),
        )}
      </g>
    );
    xCursor += month.cols.length * STEP + MONTH_GAP;
    return el;
  });

  return (
    <div className="bg-surface-base-light dark:bg-surface-base-dark shadow-secondary-base-light dark:border-surface-2-base-dark mt-4 rounded-md border border-transparent p-5 shadow-md transition-all duration-300 hover:shadow-lg dark:shadow-none dark:hover:shadow-none">
      <div className="mb-4">
        <div className="text-2xl font-semibold">Activity Heatmap</div>
        <div className="text-sm">Your development activity 6 months</div>
      </div>

      <div className="overflow-auto">
        <svg
          width="100%"
          viewBox={`0 0 ${totalWidth} ${svgHeight}`}
          style={{ display: "block", overflow: "visible" }}
        >
          {monthRenders}
        </svg>
      </div>

      <div className="mt-6 flex items-center justify-end gap-1">
        <span>Less</span>
        {(["empty", "level1", "level2", "level3"] as const).map((level) => (
          <div
            key={level}
            className="border"
            style={{
              width: CELL_SIZE,
              height: CELL_SIZE,
              borderRadius: 2,
              background: COLORS[level],
            }}
          />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}

export default ActivityHeatmap;
