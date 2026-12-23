import { useState } from 'react';
import { SegmentedControl, SegmentedControlItem } from '@/components/ui/segmented-control';
import { showCategory } from '@/scripts/project-grid';

type Props = {
  /** Number of projects in each category, in display order. */
  counts: Record<string, number>;
};

const everything = 'All';

/** Filters the static project cards below it. Without JavaScript every card stays visible. */
export function ProjectFilter({ counts }: Props) {
  const [category, setCategory] = useState(everything);
  const total = Object.values(counts).reduce((sum, count) => sum + count, 0);

  return (
    <>
      <SegmentedControl
        aria-label="Filter projects by category"
        value={category}
        onValueChange={(next) => {
          if (!next) return;
          setCategory(next);
          showCategory(next === everything ? undefined : next);
        }}
      >
        {[everything, ...Object.keys(counts)].map((name) => (
          <SegmentedControlItem key={name} value={name}>
            {name}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
      <output className="mt-6 block">
        {counts[category] ?? total} projects
      </output>
    </>
  );
}
