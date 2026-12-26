import VisualSection from '@/components/ui/VisualSection';
import Fold from '@/components/ui/Fold';
import Reveal from '@/components/ui/Reveal';
import RadialBench from '@/components/viz/RadialBench';
import GainList from '@/components/viz/GainList';
import { TRAIN_SETTINGS, UNSEEN_SETTINGS, type Setting } from '@/data/tree';
import { useTokens } from '@/theme/tokens';
import { useMediaQuery } from '@/lib/hooks';

const gain = (s: Setting) => s.scores.it[4] - s.scores.it[0];
const byGain = (items: Setting[]) => [...items].sort((a, b) => gain(a) - gain(b)).reverse();
const train = byGain(TRAIN_SETTINGS);
const unseen = byGain(UNSEEN_SETTINGS);

export default function Figure5Section({ compact = false }: { compact?: boolean }) {
  const { t } = useTokens();
  const wide = useMediaQuery('(min-width: 640px)') && !compact;

  return (
    <VisualSection id="figure-5">
      {wide ? (
        <Reveal className="figure-frame p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 text-[13px] text-ink-2">
            <div className="flex flex-wrap items-center gap-4">
              {['Base H₀', 'Iter. 1', 'Iter. 2', 'Iter. 3', 'Iter. 4'].map((label, k) => (
                <span key={label} className="inline-flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-sm" style={{ background: t.iters[k] }} />
                  {label}
                </span>
              ))}
            </div>
            <span>Benchmarks are sorted by gain. Hover over a wedge to see scores.</span>
          </div>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <RadialBench items={train} title="Train" />
            <RadialBench items={unseen} title="Unseen" />
          </div>
        </Reveal>
      ) : (
        <>
          <GainList train={TRAIN_SETTINGS} unseen={UNSEEN_SETTINGS} />
          <Fold label="How to read the scores" className="mt-3">
            Each benchmark uses its own metric on a 0–100 scale. Examples include ALE-Bench percentiles, BALROG progress for NetHack and Crafter, and levels passed in DiG-bench.
          </Fold>
        </>
      )}
    </VisualSection>
  );
}
