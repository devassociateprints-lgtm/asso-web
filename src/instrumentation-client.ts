import * as amplitude from "@amplitude/unified";

// Amplitude ingestion key — public by design; move to an env var when you set up environments.
const AMPLITUDE_API_KEY = "d4d8b96a980a6290318698a1869fd3dc";

amplitude.initAll(AMPLITUDE_API_KEY, {
  analytics: { autocapture: false },
  sessionReplay: { sampleRate: 1 },
});
