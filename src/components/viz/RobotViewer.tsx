import { useEffect, useState } from 'react';
import { PauseIcon, PlayIcon } from '@hugeicons/core-free-icons';
import FigureDialog from '@/components/ui/FigureDialog';
import Icon from '@/components/ui/Icon';
import Seg from '@/phone/ui/Seg';
import { ROBOT_FIGURES, robotFrame, type RobotFigure, type RobotRun, type RobotTask } from '@/data/robots';
import { useReducedMotion } from '@/lib/hooks';

export type RobotView = { figure: RobotFigure } | { task: RobotTask; run: RobotRun };

const iconButton = 'grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full bg-paper-2 text-ink hover:text-accent';
const cameraNames = { office: 'Office', head: 'Head', wrist: 'Wrist' };

function Playback({ task, initialRun, openFigure }: {
  task: RobotTask;
  initialRun: RobotRun;
  openFigure: (figure: RobotFigure) => void;
}) {
  const reduce = useReducedMotion();
  const [run, setRun] = useState(initialRun);
  const [playing, setPlaying] = useState(!reduce);
  const [frame, setFrame] = useState(1);
  const [camera, setCamera] = useState(task.cameras[0]);
  const [environment, setEnvironment] = useState<'real' | 'sim'>('real');
  const trial = run === 'trial';
  const total = trial ? task.steps.length : 6;
  const figure = trial ? 8 : task[run].figure;
  const label = trial ? task.steps[frame - 1] : `${environment === 'real' ? 'Real robot' : 'Simulation'} · ${cameraNames[camera]} camera`;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setFrame((f) => f % total + 1), trial ? 1450 : 1150);
    return () => window.clearInterval(timer);
  }, [playing, total, trial]);

  return (
    <div className="px-4 pb-5 sm:px-6">
      <Seg
        id="robot-run"
        label="Recorded run"
        full
        small
        value={run}
        options={[{ value: 'trial', label: 'Trial' }, { value: 'h0', label: 'Base H₀' }, { value: 'h4', label: 'Evolved H₄' }]}
        onChange={(v) => { setFrame(1); setRun(v); }}
      />
      <div className="mt-4 flex h-[min(46dvh,460px)] max-h-[60vw] items-center justify-center overflow-hidden rounded-xl bg-[#0c0e15]">
        <img className="h-full w-full object-contain" src={robotFrame(task, run, frame, camera, environment)} alt={`${task.name} · ${label} · frame ${frame} of ${total}`} />
      </div>
      <div className="mt-3 flex items-center gap-3">
        <button type="button" className={iconButton} aria-label={playing ? 'Pause' : 'Play'} onClick={() => setPlaying(!playing)}>
          <Icon icon={playing ? PauseIcon : PlayIcon} size={17} />
        </button>
        <div className="flex min-w-0 flex-1 gap-1.5">
          {Array.from({ length: total }, (_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Frame ${i + 1}`}
              aria-current={frame === i + 1 ? 'step' : undefined}
              className={`min-w-0 flex-1 cursor-pointer overflow-hidden rounded-md border-2 ${frame === i + 1 ? 'border-accent' : 'border-transparent opacity-70 hover:opacity-100'}`}
              onClick={() => { setPlaying(false); setFrame(i + 1); }}
            >
              <img className="aspect-[4/3] max-h-16 w-full object-cover" src={robotFrame(task, run, i + 1, camera, environment)} alt="" />
            </button>
          ))}
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[13px] font-[650]">
        <p><span className="tabular mr-2 text-ink-3">{frame} / {total}</span>{label}</p>
        <button type="button" className="cursor-pointer text-accent-ink underline-offset-4 hover:underline" onClick={() => { setPlaying(false); openFigure(figure); }}>
          {trial ? `Trial ${task.trial} · Figure 8` : `All views · Figure ${figure}`}
        </button>
      </div>
      {!trial && (
        <div className="mt-4 flex flex-wrap justify-between gap-2 border-t border-rule pt-4">
          <Seg id="robot-environment" label="Environment" small value={environment} onChange={setEnvironment}
            options={[{ value: 'real', label: 'Real robot' }, { value: 'sim', label: 'Simulation' }]} />
          <Seg id="robot-camera" label="Camera" small value={camera} onChange={setCamera}
            options={task.cameras.map((c) => ({ value: c, label: cameraNames[c] }))} />
        </div>
      )}
    </div>
  );
}

/** Keep the paper's full camera grids and playback controls off the comparison itself. */
export default function RobotViewer({ view, onClose }: { view: RobotView; onClose: () => void }) {
  const [figure, setFigure] = useState<RobotFigure | null>('figure' in view ? view.figure : null);
  return (
    <FigureDialog
      title={'task' in view && !figure ? `${view.task.name} · ${view.task.robot}` : `Figure ${figure}`}
      figure={figure && ROBOT_FIGURES[figure]}
      onClose={onClose}
      onBack={'task' in view ? () => setFigure(null) : undefined}
    >
      {'task' in view && <Playback task={view.task} initialRun={view.run} openFigure={setFigure} />}
    </FigureDialog>
  );
}
