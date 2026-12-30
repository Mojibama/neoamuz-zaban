import { appConfig } from "@/config/app";
import { createTracker } from "@/platform/analytics";

export const track = createTracker(() => appConfig.analyticsConsent, { record: () => {} });
