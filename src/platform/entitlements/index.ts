/**
 * What the learner may use. Screens ask `can`, never a plan name. Nothing is sold today, so the
 * free set covers everything the app has.
 *
 * A check in the app is a convenience, not protection. Anything paid must also be checked by a
 * server (receipts, API calls, downloads of paid content) before it is delivered.
 */
export type Feature = "content.paths" | "practice" | "ai.handoff" | "ai.online" | "ai.local";

export type Entitlement = { feature: Feature; expiresAt?: string };

export type Subscription = {
  plan: string;
  /** A cancelled subscription keeps its features until it expires. */
  status: "active" | "grace" | "cancelled" | "expired";
  expiresAt: string;
};

export type EntitlementSource = {
  current(): Entitlement[];
  /** For a store's "restore purchases". */
  restore?(): Promise<Entitlement[]>;
};

export const FREE: Feature[] = ["content.paths", "practice", "ai.handoff"];

export const freeSource: EntitlementSource = { current: () => FREE.map((feature) => ({ feature })) };

export function can(feature: Feature, entitlements: Entitlement[] = freeSource.current(), now = new Date()) {
  return entitlements.some((e) => e.feature === feature && (!e.expiresAt || new Date(e.expiresAt) > now));
}
