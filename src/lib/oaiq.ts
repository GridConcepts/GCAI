declare global {
  interface Window {
    oaiq?: (...args: unknown[]) => void;
  }
}

// Fires the OpenAI Pixel "lead_created" conversion event for ChatGPT ads.
// Call this once a lead is actually captured (Data Check report request,
// contact form submission) - not on page view. The pixel is loaded from
// index.html (and blog/src/components/BaseHead.astro); this is a no-op if
// it was blocked or has not loaded.
export function trackLead() {
  try {
    window.oaiq?.("measure", "lead_created", { type: "customer_action" });
  } catch (error) {
    console.error("[oaiq] measure failed:", error);
  }
}
