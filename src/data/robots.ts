import { embodied, PAPER_FIGS, recordFrame, trial } from './media';
import { TABLE6 } from './results';

export type RobotRun = 'trial' | 'h0' | 'h4';
export type RobotTask = {
  id: 'soon' | 'capx';
  name: string;
  robot: string;
  goal: string;
  trial: string;
  steps: string[];
  cameras: ('office' | 'head' | 'wrist')[];
  h0: { figure: 70 | 72; summary: string };
  h4: { figure: 71 | 73; summary: string };
  sim: number[];
  real: number[];
};

// The trials in Figure 8 are separate from the runs in Appendix E.3.
export const ROBOTS: RobotTask[] = [
  {
    id: 'soon',
    name: 'SOON',
    robot: 'Unitree G1',
    goal: 'Walk from the side room to the desk beside the white fan. Reach towards the desk without hitting an obstacle.',
    trial: 'E01',
    steps: ['Enter the aisle', 'Approach the desk', 'Line up with the desk', 'Reach within 30 cm'],
    cameras: ['head', 'office'],
    h0: { figure: 70, summary: 'The robot extends its arm while the desk is still out of reach.' },
    h4: { figure: 71, summary: 'It takes smaller steps until its hand is within 30 cm of the desk.' },
    sim: TABLE6.soonSim,
    real: TABLE6.soonReal,
  },
  {
    id: 'capx',
    name: 'CaP-X',
    robot: 'AlohaMini2',
    goal: 'Check three upside-down cups. If a cube is hidden under one, report its colour and the cup number.',
    trial: 'C-01',
    steps: ['Inspect the cups', 'Approach the cup', 'Align the gripper', 'Lift the cup to reveal the cube'],
    cameras: ['head', 'wrist'],
    h0: { figure: 72, summary: 'The robot skips cup 2 and incorrectly reports that there is no cube.' },
    h4: { figure: 73, summary: 'It pushes the cups aside, finds the green cube and reports its location.' },
    sim: TABLE6.capxSim,
    real: TABLE6.capxReal,
  },
];

export function robotFrame(task: RobotTask, run: RobotRun, frame: number, camera = task.cameras[0], environment: 'sim' | 'real' = 'real') {
  return run === 'trial' ? trial(task.id, frame) : recordFrame(task.id, run, `${environment}-${camera}`, frame);
}

export const ROBOT_FIGURES = {
  8: { src: PAPER_FIGS.embodied.src, caption: 'Real sites, simulated environments and four steps from each robot trial.' },
  69: { src: embodied(69), caption: 'SOON on the left and CaP-X on the right. The top row shows each real site above its simulated counterpart.' },
  70: { src: embodied(70), caption: 'SOON · Base H₀. The robot reaches too soon. Its hand stops about half a metre short in simulation.' },
  71: { src: embodied(71), caption: 'SOON · Evolved H₄. The robot turns after the doorway and approaches the desk in short steps.' },
  72: { src: embodied(72), caption: 'CaP-X · Base H₀. The robot checks cups 1 and 3 but misses the cube under cup 2.' },
  73: { src: embodied(73), caption: 'CaP-X · Evolved H₄. The robot retries a grasp in simulation and pushes the cups aside in the real trial. Both actions reveal the green cube.' },
};
export type RobotFigure = keyof typeof ROBOT_FIGURES;
