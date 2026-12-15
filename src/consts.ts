export const SITE = {
  title: 'OpenSecond',
  tagline: 'Architecture & Research',
  description:
    'Explainers for the OpenSecond Rust workspaces: Cognition, Runtime and Connectors. Each crate is written to be read, with the mathematics worked through and the limits stated plainly.',
  author: 'aboudzein',
  origin: 'https://opensecond.github.io',
  org: 'https://github.com/opensecond',
  main: 'https://github.com/opensecond/opensecond',
};

export type PillarId = 'cognition' | 'runtime' | 'connectors';

export const PILLAR_ORDER: PillarId[] = ['cognition', 'runtime', 'connectors'];
