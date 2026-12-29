/**
 * For backup and sync later. Types only: there is no account and no server, and progress lives on
 * the device (uninstalling the app deletes it).
 */
export type SyncEnvelope<T> = {
  schemaVersion: number;
  learnerId: string;
  deviceId: string;
  /** Set by the server on every accepted write. */
  revision: number;
  updatedAt: string;
  data: T;
};

export type PushResult<T> = { ok: true; revision: number } | { ok: false; conflict: SyncEnvelope<T> };

export type SyncAdapter<T> = {
  pull(learnerId: string): Promise<SyncEnvelope<T> | null>;
  /** Refused, with the server's copy, when `baseRevision` is no longer the latest. */
  push(envelope: SyncEnvelope<T>, baseRevision: number): Promise<PushResult<T>>;
};
