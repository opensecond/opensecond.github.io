// One bespoke concept illustration per explainer, keyed by module id (`<pillar>/<slug>`).
// There is deliberately no fallback: an explainer without its own drawing fails the build.
import CognitionWake from './CognitionWake.astro';
import CognitionPerceive from './CognitionPerceive.astro';
import CognitionRoute from './CognitionRoute.astro';
import CognitionGround from './CognitionGround.astro';
import CognitionRevision from './CognitionRevision.astro';
import CognitionFocus from './CognitionFocus.astro';
import CognitionCompact from './CognitionCompact.astro';
import CognitionScope from './CognitionScope.astro';
import CognitionMnemonic from './CognitionMnemonic.astro';
import RuntimeIdentity from './RuntimeIdentity.astro';
import RuntimeInstall from './RuntimeInstall.astro';
import RuntimeCapability from './RuntimeCapability.astro';
import RuntimeDurable from './RuntimeDurable.astro';
import RuntimeVault from './RuntimeVault.astro';
import RuntimeRebac from './RuntimeRebac.astro';
import RuntimeFleet from './RuntimeFleet.astro';
import RuntimeAgentTurn from './RuntimeAgentTurn.astro';
import RuntimeCompute from './RuntimeCompute.astro';
import RuntimeProvisioner from './RuntimeProvisioner.astro';
import ConnectorsArchitecture from './ConnectorsArchitecture.astro';
import ConnectorsImap from './ConnectorsImap.astro';
import ConnectorsGoogleDrive from './ConnectorsGoogleDrive.astro';

export interface Concept {
  // Astro components are typed loosely here; each one takes an optional `uid` for its <defs> ids.
  component: (props: { uid: string }) => unknown;
  label: string;
}

export const CONCEPTS: Record<string, Concept> = {
  'cognition/wake': {
    component: CognitionWake,
    label: 'Input spikes charge a leaking potential until it crosses the wake threshold and fires.',
  },
  'cognition/perceive': {
    component: CognitionPerceive,
    label: 'A verbatim byte span is grounded, gated by one decision token, then fanned out four ways.',
  },
  'cognition/route': {
    component: CognitionRoute,
    label: 'A DIFC lattice wall blocks cloud egress and mints an Admissible token feeding rules, a cascade scorer, and a conformal commit-or-abstain fork.',
  },
  'cognition/ground': {
    component: CognitionGround,
    label: 'Mentions link into two separate entity clusters kept apart by a cannot-link, over grounded time intervals.',
  },
  'cognition/revision': {
    component: CognitionRevision,
    label: 'A belief over valid time and transaction time is closed by a newer one, and dependent beliefs retract.',
  },
  'cognition/focus': {
    component: CognitionFocus,
    label: 'A stack of discourse frames feeds four tiers of context packed under one token budget.',
  },
  'cognition/compact': {
    component: CognitionCompact,
    label: 'A context window is masked and pruned into a four-layer cache-stable stack, the rest paged to disk.',
  },
  'cognition/scope': {
    component: CognitionScope,
    label: 'A Space-rooted tree of channels, threads and tasks with a Scope Card and a typed sideways link.',
  },
  'cognition/mnemonic': {
    component: CognitionMnemonic,
    label: 'Retention decays to its target and each review resets it while stability grows.',
  },
  'runtime/identity': {
    component: RuntimeIdentity,
    label: 'A signed statement crosses an untrusted relay; the machine name is the fingerprint of its key.',
  },
  'runtime/install': {
    component: RuntimeInstall,
    label: 'Three planes under one supervisor, a receipt of every byte, and a migration that can undo itself.',
  },
  'runtime/capability': {
    component: RuntimeCapability,
    label: 'Narrowing grants pass one reference monitor: allowed, sent to the owner bound to exact bytes, or refused.',
  },
  'runtime/durable': {
    component: RuntimeDurable,
    label: 'A stalled worker with an expired lease is fenced out by a newer token; checkpoints form a hash chain.',
  },
  'runtime/vault': {
    component: RuntimeVault,
    label: 'Two factors overlap into one key that seals an envelope inside an envelope, held behind a broker wall.',
  },
  'runtime/rebac': {
    component: RuntimeRebac,
    label: 'Relation tuples chain a user to a document; a rewrite algebra intersects and excludes usersets.',
  },
  'runtime/fleet': {
    component: RuntimeFleet,
    label: 'Heartbeats stop and suspicion accrues past two hysteresis thresholds across a seven-state lifecycle.',
  },
  'runtime/agent-turn': {
    component: RuntimeAgentTurn,
    label: 'A mention addresses one agent, each agent runs in a single-flight lane, and a hop limit stops loops.',
  },
  'runtime/provisioner': {
    component: RuntimeProvisioner,
    label: 'Six stages to ready; the three that hold a billing server can only fail through a rollback that destroys it.',
  },
  'runtime/compute': {
    component: RuntimeCompute,
    label: 'Space grants gate ordered provider tiers through a hysteresis deadband into a capped swarm fork and a fenced cross-engine handoff.',
  },
  'connectors/architecture': {
    component: ConnectorsArchitecture,
    label: 'Push hints wake a cursor pull through six components with a fenced lease and persist-then-commit.',
  },
  'connectors/imap': {
    component: ConnectorsImap,
    label: 'Mail over TLS fills a UID rail; the cursor slides past new UIDs, and a new UIDVALIDITY epoch re-reads a bounded window.',
  },
  'connectors/google-drive': {
    component: ConnectorsGoogleDrive,
    label: 'A start token is snapshotted first, a scoped folder feeds one event per revision, and a trashed revision keeps its own identity.',
  },
};
