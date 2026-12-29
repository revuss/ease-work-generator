export const modelCatalog = [
  {
    id: 'rover',
    name: 'Rover',
    description:
      'The complete character, assembled from reusable wheels, body and head parts.',
    props: 'accent · explosion (0–1) · spin',
    usage: '<Rover accent={kitTheme.colours.coral} explosion={0.5} spin={0} />',
  },
  {
    id: 'wheel',
    name: 'Wheel',
    description: 'A reusable rover wheel with tyre, hub and centre cap.',
    props: 'position [x, y, z] · spin (radians)',
    usage: '<Wheel position={[0, 0, 1]} spin={0.4} />',
  },
  {
    id: 'gear',
    name: 'Gear',
    description:
      'A toothed gear for assembly scenes and part-selection animations.',
    props: 'rotation (radians) · colour',
    usage: '<Gear rotation={0.5} colour={kitTheme.colours.gold} />',
  },
  {
    id: 'bolt',
    name: 'Bolt',
    description: 'A threaded screw/bolt with a hexagonal head.',
    props: 'Use a parent group for position, rotation and scale.',
    usage: '<group scale={0.8}><Bolt /></group>',
  },
  {
    id: 'screwdriver',
    name: 'Screwdriver',
    description: 'Rounded handle, metal shaft and flat tip.',
    props: 'accent',
    usage: '<Screwdriver accent={kitTheme.colours.coral} />',
  },
  {
    id: 'wrench',
    name: 'Wrench',
    description: 'A reusable open-ended wrench with a ring handle.',
    props: 'Use a parent group for position, rotation and scale.',
    usage: '<group rotation={[0, 0, 0.2]}><Wrench /></group>',
  },
  {
    id: 'device',
    name: 'Device',
    description:
      'An illustrative laptop for parent and browser-learning scenes.',
    props: 'Use a parent group for position, rotation and scale.',
    usage: '<Device />',
  },
] as const;

export type ModelId = (typeof modelCatalog)[number]['id'];
