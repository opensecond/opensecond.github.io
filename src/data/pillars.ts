import type { PillarId } from '../consts';

export interface Crate {
  name: string;
  /** The explainer's module slug, when the crate has its own explainer. */
  explainer?: string;
  /** For crates covered by a shared explainer: where in it. */
  section?: string;
  description?: string;
  walkthrough?: boolean;
}

export interface Pillar {
  id: PillarId;
  name: string;
  repo: string;
  summary: string;
  intro: string[];
  question: string;
  order: string[];
  crates: Crate[];
  planned: { name: string; description: string }[];
  reading: string[];
}

export const PILLARS: Record<PillarId, Pillar> = {
  cognition: {
    id: 'cognition',
    name: 'Cognition',
    repo: 'https://github.com/opensecond/cognition',
    question: 'How does an assistant notice, understand, remember and revise what it knows?',
    summary:
      'Zero-I/O building blocks for an assistant\'s mind: when to wake, what a message claims, where it may safely route, which entity it means, what is believed and since when, what holds attention, what fits in context, and how conversations relate.',
    intro: [
      'OpenSecond Cognition is a public multi-crate Rust research workspace of standalone building blocks. Every crate is written to be read from first principles: linear modules, inline mathematical derivations, honest failure boundaries, and zero framework lock-in.',
      'Each crate does no I/O of its own. Hosts own models, storage and the network; the crates own the decisions, and every decision can be replayed byte for byte.',
    ],
    order: ['wake', 'perceive', 'route', 'ground', 'revision', 'focus', 'compact', 'scope', 'mnemonic'],
    crates: [],
    planned: [
      {
        name: 'opensecond-provenance',
        description:
          'Claim lineage, excerpt grounding, and verifiable citation graphs connecting assertions back to primary sources.',
      },
    ],
    reading: [
      'Start with the explainer here to build intuition for the math and the boundaries.',
      'Read `crates/<name>/docs/CONCEPTS.md` and `ADR-0001` for citations and trade-offs.',
      'Follow the numbered file tour inside `crates/<name>/src/lib.rs` from primitives up to the façade.',
      'Run `cargo run -p <crate> --example walkthrough` and trace every state transition on stdout.',
    ],
  },
  runtime: {
    id: 'runtime',
    name: 'Runtime',
    repo: 'https://github.com/opensecond/runtime',
    question: 'Who is this machine, do I trust it, and what may it do on my behalf?',
    summary:
      'Zero-I/O systems primitives: machine identity, install lifecycle, capability authority, durable execution, a secret vault, relationship-based access, fleet liveness, multi-agent turn routing, self-host provisioning and Space-scoped compute routing.',
    intro: [
      'OpenSecond Runtime is the identity, trust and systems foundation beside Cognition and Connectors. It is a public Rust workspace of small crates that do no I/O of their own.',
      'Each one answers a single question about machines that work together: who is this, do I trust it, what exactly did it say, what may it do on my behalf, how does its work survive a crash, where does it keep its secrets, who may see what it holds, is it still there and free to take more work, which agent answers when several share a conversation, how does it get onto a machine and off again without leaving a mess, how does a new server get built in your own cloud account without a failed one left billing, and which model account runs each agent or task worker without leaking across Spaces or thrashing at quota limits? Each is written to be read, with the mathematics worked through in small numbers and a plain account of where its promises stop.',
    ],
    order: ['identity', 'install', 'capability', 'durable', 'vault', 'rebac', 'fleet', 'agent-turn', 'provisioner', 'compute'],
    crates: [],
    planned: [
      {
        name: 'opensecond-runtime-sealed',
        description: 'End-to-end encrypted sessions and pairing (Noise and CPace) over the identities above.',
      },
      {
        name: 'opensecond-runtime-relay',
        description: 'Reaching a machine behind a home router through a relay that can’t read what it carries.',
      },
      {
        name: 'opensecond-runtime-acp',
        description: 'Harness primitives for driving coding agents over the Agent Client Protocol.',
      },
    ],
    reading: [
      'Read its explainer here. It starts with a real case, byte by byte, before any theory.',
      'Read `docs/CONCEPTS.md` for the proofs, and `docs/ADR-0001` for the choices and their cost.',
      'Follow the reading order at the top of `src/lib.rs`.',
      'Run its walkthrough: `cargo run -p <crate> --example walkthrough` prints every byte it signs, seals or fences.',
    ],
  },
  connectors: {
    id: 'connectors',
    name: 'Connectors',
    repo: 'https://github.com/opensecond/connectors',
    question: 'How do outside signals arrive exactly once, in order, without leaking authority?',
    summary:
      'Modular connector contracts and hybrid push/pull ingestion: tenant isolation, cursors, fencing leases, commit-after-persist dedupe, and adapters for GitHub, Gmail, IMAP and SMTP mail, Google Calendar, Google Drive, Outlook, Slack and MCP.',
    intro: [
      'OpenSecond Connectors is the full-I/O sibling of Cognition: a public Rust 2024 multi-crate workspace for modular connector contracts and hybrid push/pull ingestion.',
      'Every crate separates pure contracts from async runtime coordination and storage ports, so you can study ingestion mechanics from first principles and hand clean, deduplicated signals straight to OpenSecond Cognition.',
    ],
    order: ['architecture', 'imap', 'google-drive'],
    crates: [
      { name: 'opensecond-connector-core', explainer: 'architecture', section: '#component-1-identity-manifest',
        description: 'Pure zero-I/O connector contracts: TenantKey, ConnectorManifest, SignalEvent, ExternalIdentity, cursors, fencing leases, health, retry directives, and async ports.' },
      { name: 'opensecond-connector-runtime', explainer: 'architecture', section: '#component-4-coordination-reliability', walkthrough: true,
        description: 'Async Tokio ingestion engine: hybrid push-hint + cursor-pull convergence, lease fencing, commit-after-persist dedupe, typed backoff, and an auth circuit-breaker.' },
      { name: 'opensecond-connector-sqlite', explainer: 'architecture', section: '#component-5-persistence-secret-ports',
        description: 'Bundled SQLite persistence adapter: WAL mode, versioned migrations, monotonic lease epochs, and multi-tenant isolation for StateStore and EventSink.' },
      { name: 'opensecond-connector-postgres',
        description: 'Multi-pod PostgreSQL persistence adapter implementing StateStore, EventSink and OAuthTokenStore with schema isolation and SKIP LOCKED lease fencing.' },
      { name: 'opensecond-connector-oauth',
        description: 'Multi-tenant OAuth2 PKCE, lock-fenced token refresh, narrowed picker tokens, and envelope cipher primitives.' },
      { name: 'opensecond-connector-github', explainer: 'architecture', section: '#component-2-transport-cursor',
        description: 'Inbound GitHub connector: constant-time HMAC-SHA256 webhook verification and ETag/rate-limit aware REST v3 cursor polling.' },
      { name: 'opensecond-connector-gmail',
        description: 'Gmail connector: History API cursor sync, Pub/Sub push hints, watch renewal, attachment download, and RFC 2822 MIME actions.' },
      { name: 'opensecond-connector-imap', explainer: 'imap',
        description: 'App-password IMAP and SMTP mail for Gmail, iCloud Mail, Fastmail or any host: TLS only, a (UIDVALIDITY, last UID) cursor per folder, idempotent drafts, sending and search.' },
      { name: 'opensecond-connector-google-drive', explainer: 'google-drive',
        description: 'Google Drive v3 Changes API connector: start-token snapshot then backfill, one event per file revision, folder scopes, expired-token recovery, and file actions over OAuth.' },
      { name: 'opensecond-connector-google-calendar',
        description: 'Google Calendar v3 connector: syncToken incremental pulls, 410 Gone resync recovery, and event mutations.' },
      { name: 'opensecond-connector-outlook',
        description: 'Microsoft Graph Outlook Mail and Calendar connector: delta sync, subscription lifecycle, constant-time webhook verification, idempotent draft/send.' },
      { name: 'opensecond-connector-slack',
        description: 'Slack connector: conversations history/replies backfill, v0 HMAC-SHA256 webhook verification, and Web API chat actions.' },
      { name: 'opensecond-connector-mcp',
        description: 'Streamable-HTTP Model Context Protocol connector: session lifecycle, tool-list hash caching, SSE/JSON parsing, byte caps, and ActionConnector execution.' },
    ],
    planned: [
      {
        name: 'opensecond-connector-cognition',
        description:
          'Zero-glue EventSink bridge mapping SignalEvent and ExternalIdentity directly into opensecond-wake and opensecond-ground (ExternalKey).',
      },
    ],
    reading: [
      'Start with the architecture explainer, then the IMAP and Google Drive explainers, and hover any dotted term for a plain-language card.',
      'Read `crates/<name>/docs/CONCEPTS.md` and `ADR-*.md` for first-principles trade-offs and failure boundaries.',
      'Follow the numbered tour inside `crates/<name>/src/lib.rs` from primitives up to the runtime and stores.',
      'Run `cargo run -p opensecond-connector-runtime --example walkthrough` and trace every lease, crash recovery and health transition on stdout.',
    ],
  },
};

export function pillarOf(moduleId: string): PillarId {
  return moduleId.split('/')[0] as PillarId;
}

export function slugOf(moduleId: string): string {
  return moduleId.split('/').slice(1).join('/');
}
