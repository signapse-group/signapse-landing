type Pair = { vi: string; en: string };
export type Release = {
  id: string;
  updated: string;
  effective: string;
  summary: Pair;
  body: Pair;
  sections?: { label: Pair; effective: string }[];
};
export function selectRelease(
  releases: Release[],
  requested: string | null,
  now = Date.now(),
) {
  // Each milestone is a complete bilingual snapshot, including staged changes.
  const available = releases
    .filter(
      (r) =>
        r.summary.vi?.trim() &&
        r.summary.en?.trim() &&
        r.sections?.every(
          (section) =>
            section.label.vi?.trim() &&
            section.label.en?.trim() &&
            Date.parse(section.effective) <= Date.parse(r.effective),
        ) !== false &&
        r.body.vi?.trim() &&
        r.body.en?.trim() &&
        Number.isFinite(Date.parse(r.effective)),
    )
    .sort((a, b) => Date.parse(b.effective) - Date.parse(a.effective));
  const history = available.filter((r) => Date.parse(r.effective) <= now);
  const current = history[0];
  const upcoming = available
    .filter((r) => Date.parse(r.effective) > now)
    .reverse();
  const selected = upcoming.find((r) => r.id === requested) ?? current;
  const archived = history.slice(1).find((r) => r.id === requested);
  return { selected, current, upcoming, history, archived };
}
