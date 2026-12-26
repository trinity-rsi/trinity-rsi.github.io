import { useState } from 'react';
import { ArrowUpRight01Icon, PlayIcon } from '@hugeicons/core-free-icons';
import VisualSection from '@/components/ui/VisualSection';
import Icon from '@/components/ui/Icon';
import Fold from '@/components/ui/Fold';
import { ScrubPanel } from '@/components/viz/IterScrub';
import RobotViewer, { type RobotView } from '@/components/viz/RobotViewer';
import { scene, trial } from '@/data/media';
import { ROBOTS, robotFrame, type RobotTask } from '@/data/robots';
import { useTokens } from '@/theme/tokens';
import { useSeenOnce } from '@/lib/hooks';

type OpenViewer = (view: RobotView) => void;
const linkStyle = 'inline-flex cursor-pointer items-center gap-1 text-[13px] font-[650] text-ink-2 underline-offset-4 hover:text-accent-ink hover:underline';
const mediaStyle = 'group relative cursor-pointer overflow-hidden bg-paper-2 text-left text-white';
const overlay = 'absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-black/70 to-transparent px-2.5 pb-2 pt-6 text-[11px] font-[650] sm:px-3.5 sm:pb-3 sm:text-[13px]';

function RobotStudy({ task, open }: { task: RobotTask; open: OpenViewer }) {
  return (
    <article className="grid gap-4 border-t border-rule-2 pt-5 @min-[940px]:row-span-3 @min-[940px]:grid-rows-subgrid" aria-labelledby={`task-${task.id}`}>
      <header>
        <h3 id={`task-${task.id}`} className="flex items-baseline gap-3">
          <span className="display-md text-[clamp(1.65rem,2.5vw,2.1rem)]">{task.name}</span>
          <span className="text-[15px] font-[620] text-ink-2">{task.robot}</span>
        </h3>
        <p className="mt-2 max-w-[62ch] text-[15px] leading-[1.5] text-pretty text-ink-2">{task.goal}</p>
      </header>

      {/* Figure 8 trial alongside the actual site and its reconstruction in Figure 69. */}
      <div className="grid aspect-[2.1] grid-cols-[2fr_1fr] grid-rows-2 gap-1.5 rounded-[16px]">
        <button
          type="button" aria-haspopup="dialog" aria-label={`Replay ${task.name} trial from Figure 8`}
          onClick={() => open({ task, run: 'trial' })}
          className={`${mediaStyle} row-span-2 rounded-l-[16px]`}
        >
          <img className="h-full w-full object-cover object-[65%_center]" loading="lazy" src={trial(task.id, 4)}
            alt={task.id === 'soon' ? 'The G1 reaches towards the desk next to the fan.' : 'AlohaMini2 lifts a cup to reveal a red cube.'} />
          <span className={`${overlay} pt-12`}>
            <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-[#12141c] group-hover:bg-accent group-hover:text-white sm:h-8 sm:w-8">
              <Icon icon={PlayIcon} size={14} stroke={2.3} />
            </span>
            Replay trial · Fig. 8
          </span>
        </button>
        {(['real', 'sim'] as const).map((env) => (
          <button type="button" key={env} aria-haspopup="dialog" aria-label={`Open Figure 69 · ${task.name} ${env === 'real' ? 'real site' : 'simulation'}`}
            onClick={() => open({ figure: 69 })} className={`${mediaStyle} ${env === 'real' ? 'rounded-tr-[16px]' : 'rounded-br-[16px]'}`}>
            <img className="h-full w-full object-cover" loading="lazy" src={scene(task.id, env)} alt={task.id === 'soon' ? 'Office with a desk and white fan' : 'AlohaMini2 and three numbered cups'} />
            <span className={overlay}>{env === 'real' ? 'Real site' : 'Simulation'} <Icon icon={ArrowUpRight01Icon} size={13} className="hidden group-hover:block" /></span>
          </button>
        ))}
      </div>

      <div className="@container divide-y divide-rule">
        {(['h0', 'h4'] as const).map((run) => {
          const { figure, summary } = task[run];
          const label = run === 'h0' ? 'Base H₀' : 'Evolved H₄';
          return (
            <div key={run} className="grid items-center gap-2.5 py-3 first:pt-0 last:pb-0 @min-[500px]:grid-cols-[1fr_1.06fr] @min-[500px]:gap-5">
              <div>
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <h4 className="text-[15px] font-[760]">{label}</h4>
                  <button type="button" aria-haspopup="dialog" className={linkStyle} onClick={() => open({ figure })}>
                    Fig. {figure} <Icon icon={ArrowUpRight01Icon} size={13} />
                  </button>
                </div>
                <p className="mt-1 text-[14px] leading-[1.45] text-pretty text-ink-2">{summary}</p>
              </div>
              <button type="button" className="group relative grid cursor-pointer grid-cols-3 gap-[3px] overflow-hidden rounded-[10px]"
                aria-label={`Replay ${task.name} ${label} · Figure ${figure}`} aria-haspopup="dialog" onClick={() => open({ task, run })}>
                {(task.id === 'soon' ? [2, 4, 6] : [1, 3, 6]).map((frame) => (
                  <img key={frame} loading="lazy" className="aspect-[4/3] w-full object-cover" src={robotFrame(task, run, frame)} alt="" />
                ))}
                <span className="absolute inset-0 grid place-items-center bg-black/35 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Icon icon={PlayIcon} size={21} stroke={2.2} />
                </span>
              </button>
            </div>
          );
        })}
      </div>
    </article>
  );
}

function SuccessRates() {
  const { t } = useTokens();
  const [it, setIt] = useState(4);
  const [ref, seen] = useSeenOnce<HTMLDivElement>(0.1);
  return (
    <div ref={ref} className="mt-12 grid items-center gap-6 border-t border-rule-2 pt-8 @min-[940px]:mt-16 @min-[940px]:grid-cols-[0.84fr_2fr] @min-[940px]:gap-10 @min-[940px]:pt-10">
      <div>
        <p className="text-[14px] font-[700] text-accent">Table 6 · Success rates</p>
        <h3 className="display-md mt-2 text-[clamp(1.55rem,2.45vw,2.1rem)] text-balance">Both robots went from 0% to 60% success</h3>
        <p className="mt-3 font-serif text-[17px] leading-[1.55] text-ink-2">
          The G1 reached 60% at iteration 3. The AlohaMini2 reached it one iteration later.
        </p>
        <Fold label="How we evaluated the robots" className="mt-3">
          Both tasks used the Harness at node d → a. For each task and Harness we prepared skills in five simulation trials, excluded those trials from scoring and froze the skills for testing.
          The interfaces, guidance and success criteria varied across deployments. The scores measure each Harness together with its prepared skills.
        </Fold>
      </div>
      <div>
        <div className="grid gap-4 @min-[670px]:grid-cols-2">
          {ROBOTS.map((task) => (
            <ScrubPanel
              key={task.id} title={task.name} sub={task.robot} lo={0} hi={100} ticks={[0, 50, 100]} digits={0} unit="%"
              it={it} setIt={setIt} seen={seen}
              label={`${task.name} success rates from H₀ to H₄. Simulation ${task.sim.join(', ')} percent. Real robot ${task.real.join(', ')} percent.`}
              series={[
                { label: 'Simulation', vals: task.sim, color: t.explorer },
                { label: 'Real robot', vals: task.real, color: t.accent },
              ]}
            />
          ))}
        </div>
        <p className="mt-3 text-center text-[13px] text-ink-2">Tap or hover over either chart to compare the same iteration.</p>
      </div>
    </div>
  );
}

export default function RealWorldSection() {
  const [view, setView] = useState<RobotView | null>(null);
  return (
    <VisualSection id="real-world" links={
      <>
        <button type="button" className={linkStyle} aria-haspopup="dialog" onClick={() => setView({ figure: 8 })}>Figure 8 · Trials <Icon icon={ArrowUpRight01Icon} size={14} /></button>
        <button type="button" className={linkStyle} aria-haspopup="dialog" onClick={() => setView({ figure: 69 })}>Figure 69 · Environments <Icon icon={ArrowUpRight01Icon} size={14} /></button>
      </>
    }>
      <div className="grid gap-x-10 gap-y-10 @min-[940px]:grid-cols-2 @min-[940px]:gap-y-5">
        {ROBOTS.map((task) => <RobotStudy key={task.id} task={task} open={setView} />)}
      </div>
      <SuccessRates />
      {view && <RobotViewer view={view} onClose={() => setView(null)} />}
    </VisualSection>
  );
}
