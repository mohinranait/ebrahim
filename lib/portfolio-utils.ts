export function cleanProjectTechs(technologies: string[] = []): string[] {
  const aliasMap: Record<string, string> = {
    reac: "React.js",
    note: "Node.js",
    "tailwind css": "Tailwind CSS",
    "tailwind": "Tailwind CSS",
    nextjs: "Next.js",
    reactjs: "React.js",
    nodejs: "Node.js",
    reduxjs: "Redux",
    "redux.js": "Redux",
    js: "JavaScript",
    ts: "TypeScript",
  };

  const seen = new Set<string>();
  const cleaned: string[] = [];

  for (const raw of technologies) {
    const trimmed = (raw || "").trim();
    if (!trimmed || trimmed.length < 2) continue;

    const lower = trimmed.toLowerCase();
    const mapped = aliasMap[lower] || trimmed;
    const key = mapped.toLowerCase();

    if (!seen.has(key)) {
      seen.add(key);
      cleaned.push(mapped);
    }
  }

  return cleaned;
}

export function computeExperienceYears(joinDate?: string): string {
  const start = joinDate ? new Date(joinDate) : new Date("2024-03-01");
  if (Number.isNaN(start.getTime())) return "2+";
  const now = new Date();
  const months =
    (now.getFullYear() - start.getFullYear()) * 12 +
    (now.getMonth() - start.getMonth());
  const years = Math.max(1, months / 12);
  if (years >= 2.5) return `${Math.floor(years)}.5+`;
  return `${Math.floor(years)}+`;
}

export function formatMonthYear(dateStr?: string): string {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

export function computeDurationLabel(
  startDate: string,
  endDate?: string,
  current?: boolean
): string {
  const start = new Date(startDate);
  const end = current || !endDate ? new Date() : new Date(endDate);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return "";

  const totalMonths = Math.max(
    1,
    (end.getFullYear() - start.getFullYear()) * 12 +
      (end.getMonth() - start.getMonth()) +
      1
  );
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (years > 0 && months > 0) return `${years} yr ${months} mo`;
  if (years > 0) return `${years} yr${years > 1 ? "s" : ""}`;
  return `${months} mo${months > 1 ? "s" : ""}`;
}

export function isMeaningfulText(text?: string | null): boolean {
  if (!text) return false;
  const trimmed = text.trim();
  if (!trimmed) return false;
  return trimmed.toLowerCase() !== "description";
}
