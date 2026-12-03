'use client';

import { ChapterShell, CompactCard, ProseBlock } from '../primitives';

/** Details only — 2-column grid; odd last card spans full width. */
export default function DetailsContent({
  sections,
  tables,
  orphanTables,
  chapterId,
  isFirst,
  hideHeading,
}) {
  const total = sections.length;
  const oddLast = total % 2 === 1;

  return (
    <ChapterShell
      label="Details"
      chapterId={chapterId}
      isFirst={isFirst}
      hideHeading={hideHeading}
      orphanTables={orphanTables}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {sections.map((section, i) => {
          const isLastOdd = oddLast && i === total - 1;
          const sectionTables = (tables || []).filter((t) => t.title === section.heading);
          if (section.fullWidth) {
            return (
              <div key={`${section.heading}-${i}`} className="sm:col-span-2">
                <ProseBlock section={section} tables={sectionTables} index={i} />
              </div>
            );
          }
          return (
            <div
              key={`${section.heading}-${i}`}
              className={isLastOdd ? 'sm:col-span-2' : undefined}
            >
              <CompactCard
                section={section}
                tables={sectionTables}
                index={i}
              />
            </div>
          );
        })}
      </div>
    </ChapterShell>
  );
}
