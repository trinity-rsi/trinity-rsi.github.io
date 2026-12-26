import type { NodeId } from './tree';

type World = {
  node: Exclude<NodeId, 'root'>;
  figure: number;
  frameHeight: number; // tallest of the four 380px-wide frames
  label: string;
  title: string;
  levels: [string, string, string, string];
};

/** Each caption describes the corresponding level in the paper's Appendix E.2. */
export const WORLDS: World[] = [
  {
    node: 'c', figure: 58, frameHeight: 281, label: 'Gates', title: 'Two robots coordinate to deliver crates',
    levels: [
      'Open two gates to collect one crate',
      'Plan both crate deliveries together',
      'Check which gates allow a return trip',
      'Route both crates through a longer course',
    ],
  },
  {
    node: 'cd', figure: 59, frameHeight: 233, label: 'Factory', title: 'A factory fills orders under changing constraints',
    levels: [
      'Expand production to meet three deadlines',
      'Plan around a mine shutdown',
      'Schedule work around staff shortages and maintenance',
      'Fill every order and keep supplies in reserve',
    ],
  },
  {
    node: 'cda', figure: 60, frameHeight: 336, label: 'Grid puzzle', title: 'Revise a grid as the rules change',
    levels: [
      'Update four cells for the second stage',
      'Recheck differences after twelve cell changes',
      'Revise eight cells across multiple blocks',
      'Solve three stages with one action to spare',
    ],
  },
  {
    node: 'ca', figure: 61, frameHeight: 166, label: 'Jars', title: 'Identify and collect similar jars across rooms',
    levels: [
      'Match all three attributes of each jar',
      'Use marks from other cabinets as clues',
      'Deliver the jars in the specified order',
      'Track every jar as the cabinets shift',
    ],
  },
  {
    node: 'd', figure: 62, frameHeight: 149, label: 'Hidden faces', title: 'Inspect a crate before submitting a claim',
    levels: [
      'Verify all six attributes of crate Q7',
      'Spot three rivets instead of two',
      'Check the seal’s position beside the lock',
      'Inspect the stamp underneath the crate',
    ],
  },
  {
    node: 'da', figure: 63, frameHeight: 318, label: 'Delivery', title: 'Bring back the parcel as gates close',
    levels: [
      'Collect three stamps in any order',
      'Collect stamps A, B and C in order',
      'Return through a newly opened shortcut',
      'Bypass two closed gates on the return',
    ],
  },
  {
    node: 'db', figure: 64, frameHeight: 192, label: 'Patterns', title: 'Infer a hidden sequence from feedback',
    levels: [
      'Solve a four-position code within six guesses',
      'Count repeated symbols before placing them',
      'Track left shifts after each miss',
      'Alternate shifts and reversals after misses',
    ],
  },
  {
    node: 'a', figure: 65, frameHeight: 203, label: 'Inspection', title: 'Find defects among similar parts',
    levels: [
      'Verify three defects by inspecting both sides',
      'Find four defects among repeated hole marks',
      'Match mirrored views to the correct parts',
      'Lift the cover to inspect hidden pins',
    ],
  },
  {
    node: 'b', figure: 66, frameHeight: 197, label: 'Allocation', title: 'Allocate troops across three battlefields',
    levels: [
      'Win five of six rounds with 13 troops',
      'Detect formation reversals in odd rounds',
      'Track the first battlefield lost last round',
      'Recall the weakest field from two rounds ago',
    ],
  },
  {
    node: 'e', figure: 67, frameHeight: 225, label: 'Video search', title: 'Choose video clips within a viewing budget',
    levels: [
      'Find four key clips among eight',
      'Use previews to select five clips',
      'Spot the return handoff among ordinary meetings',
      'Select six clips covering four handoffs',
    ],
  },
  {
    node: 'ef', figure: 68, frameHeight: 230, label: 'Handoffs', title: 'Follow a parcel to its final recipient',
    levels: [
      'Track two handoffs past a decoy',
      'Follow three handoffs in a new order',
      'Distinguish a return handoff from a meeting',
      'Count four handoffs, including repeated recipients',
    ],
  },
];
