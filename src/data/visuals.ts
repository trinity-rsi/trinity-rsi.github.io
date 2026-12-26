/** The order here also drives both menus and the active section when switching layouts. */
export const VISUALS = {
  'figure-5': {
    label: 'Benchmarks',
    source: 'Figure 5',
    title: 'Scores across 44 benchmarks',
    note: '44 benchmarks',
    description: 'Follow each benchmark from the base Harness H₀ through four iterations. The two robot tasks count in both groups, with simulation in Train and hardware in Unseen.',
  },
  'real-world': {
    label: 'Real robots',
    source: 'Appendix E.3',
    title: 'From simulation to two real robots',
    note: 'SOON and CaP-X',
    description: 'We recreated both sites in simulation. Each Harness had five practice runs per task. We then froze the skills it learned and tested them in simulation and on the robots.',
  },
  simulations: {
    label: 'Simulations',
    source: 'Appendix E.2',
    title: 'Simulated training worlds',
    note: '11 tasks, 44 levels',
    description: 'Each of the 11 tasks has four levels of increasing difficulty. Select a task to see how the rules change from one iteration to the next.',
  },
  'visual-record': {
    label: 'H₀ vs H₄',
    source: 'Appendix E.1',
    title: 'Two runs from the same start',
    note: '44 pairs of final frames',
    description: 'Drag the divider to compare the final frames of two runs on the same task. The base Harness H₀ falls short on the left. After four iterations, H₄ completes the task on the right.',
  },
};

export type VisualId = keyof typeof VISUALS;
export const VISUAL_IDS = Object.keys(VISUALS) as VisualId[];
export const SECTION_IDS = ['film', ...VISUAL_IDS, 'team', 'cite'];

export const CHAPTERS = [
  { id: 'film', label: 'Film', note: 'The paper in 1 minute 46' },
  ...VISUAL_IDS.map((id) => {
    const { label, source, note } = VISUALS[id];
    return { id, label, note: `${source} · ${note}` };
  }),
  { id: 'cite', label: 'Cite', note: 'Authors and BibTeX' },
];
