import { useRef, useState } from 'react';
import { ArrowLeft01Icon, ArrowRight01Icon, ArrowUpRight01Icon } from '@hugeicons/core-free-icons';
import FigureDialog from '@/components/ui/FigureDialog';
import Icon from '@/components/ui/Icon';
import VisualSection from '@/components/ui/VisualSection';
import { nodeFigure, nodeLevel } from '@/data/media';
import { WORLDS } from '@/data/simulations';
import { nodeById, pathLabel } from '@/data/tree';
import { useReducedMotion } from '@/lib/hooks';

const arrowStyle = 'grid size-10 cursor-pointer place-items-center rounded-full border border-rule bg-surface text-ink transition-colors hover:border-ink-3';

export default function SimulationsSection() {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState<'paper' | number | null>(null);
  const strip = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const world = WORLDS[index];

  function select(i: number, focus = false) {
    const next = (i + WORLDS.length) % WORLDS.length;
    setIndex(next);
    const row = strip.current;
    const button = row?.querySelectorAll('button')[next];
    if (!row || !button) return;
    if (focus) button.focus({ preventScroll: true });
    row.scrollTo({ left: button.offsetLeft - (row.clientWidth - button.offsetWidth) / 2, behavior: reduce ? 'instant' : 'smooth' });
  }

  return (
    <VisualSection id="simulations">
      <div
        ref={strip}
        role="group"
        aria-label="Training tasks"
        className="relative flex gap-2 overflow-x-auto px-1 pt-1 pb-2 [scrollbar-width:thin]"
      >
        {WORLDS.map((item, i) => (
          <button
            type="button"
            key={item.node}
            aria-pressed={index === i}
            aria-controls="training-levels"
            onClick={() => select(i)}
            onKeyDown={(e) => {
              if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
              e.preventDefault();
              select(i + (e.key === 'ArrowRight' ? 1 : -1), true);
            }}
            className="group min-w-[88px] flex-1 cursor-pointer rounded-xl p-1 text-[12.5px] font-[650] text-ink-2 transition-colors hover:bg-paper-2 aria-pressed:bg-accent-wash aria-pressed:text-accent-ink"
          >
            <img loading="lazy" className="aspect-[1.65] w-full rounded-lg bg-ink/[0.06] object-contain ring-accent group-aria-pressed:ring-2" src={nodeLevel(item.node, 1)} alt="" />
            <span className="mt-2 block whitespace-nowrap">{item.label}</span>
          </button>
        ))}
      </div>

      <div id="training-levels" className="mt-5 border-t border-rule-2 pt-5 @min-[800px]:mt-6 @min-[800px]:pt-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <div className="flex items-center gap-2.5">
            <button type="button" aria-label="Previous simulation" className={arrowStyle} onClick={() => select(index - 1)}>
              <Icon icon={ArrowLeft01Icon} />
            </button>
            <span className="tabular text-[13px] font-[650] text-ink-2">{index + 1} / {WORLDS.length}</span>
            <button type="button" aria-label="Next simulation" className={arrowStyle} onClick={() => select(index + 1)}>
              <Icon icon={ArrowRight01Icon} />
            </button>
          </div>
          <h3 className="display-md order-last basis-full text-[clamp(1.3rem,2cqw,1.75rem)] leading-[1.16] text-pretty @min-[800px]:order-none @min-[800px]:flex-1" aria-live="polite">
            {world.title}
          </h3>
          <button
            type="button" aria-haspopup="dialog" onClick={() => setOpen('paper')}
            className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 text-[14px] font-[680] text-accent-ink underline-offset-4 hover:underline"
          >
            Figure {world.figure} <Icon icon={ArrowUpRight01Icon} size={16} />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-6 @min-[800px]:grid-cols-4 @min-[800px]:gap-x-5">
          {world.levels.map((caption, i) => (
            <figure key={caption}>
              <button
                type="button" aria-haspopup="dialog" onClick={() => setOpen(i)}
                aria-label={`Enlarge ${world.label}, iteration ${i + 1}`}
                className="block w-full cursor-zoom-in rounded-xl hover:ring-2 hover:ring-accent"
              >
                <img
                  src={nodeLevel(world.node, i + 1)}
                  alt={`${world.label} training level, iteration ${i + 1}, completed`}
                  style={{ aspectRatio: `380 / ${world.frameHeight}` }}
                  loading="lazy" className="block w-full rounded-xl bg-paper-2 object-contain"
                />
              </button>
              <figcaption className="mt-3">
                <p className="text-[13px] font-[720] text-accent-ink">Iteration {i + 1}</p>
                <p className="mt-1 text-[14px] leading-[1.4] text-pretty text-ink-2 @min-[800px]:text-[15px]">{caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      {typeof open === 'number' && (
        <FigureDialog title={`${world.label} · Iteration ${open + 1}`} onClose={() => setOpen(null)}>
          <figure>
            <img src={nodeLevel(world.node, open + 1)} alt={world.title} className="mx-auto max-h-[65dvh] w-full object-contain" />
            <figcaption className="px-5 py-4 text-ink-2">{world.levels[open]}</figcaption>
          </figure>
        </FigureDialog>
      )}
      {open === 'paper' && (
        <FigureDialog
          title={`Figure ${world.figure} · ${world.label}`}
          figure={{
            src: nodeFigure(world.node),
            caption: `Node ${pathLabel(world.node)} · ${nodeById[world.node].name}. Each iteration pairs a failed attempt with a successful retry after a module update.`,
          }}
          onClose={() => setOpen(null)}
        />
      )}
    </VisualSection>
  );
}
