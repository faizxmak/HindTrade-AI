// Optional Deepgram client configuration if you decide to use the official SDK in the future.
// Currently, the proxy route (api/stt) uses a direct REST fetch to avoid dependencies.

export const getDeepgramClient = () => {
  // If you install @deepgram/sdk, you can initialize it here:
  // import { createClient } from "@deepgram/sdk";
  // return createClient(process.env.DEEPGRAM_API_KEY);
  console.warn("Deepgram SDK not installed. Using native fetch in /api/stt/route.ts");
  return null;
};
