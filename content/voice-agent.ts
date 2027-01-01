/** Every word the voice agent's interface says. What the agent itself knows and how it behaves: lib/agent/. */

export const voiceAgent = {
  greeting: "Hello. I'm the intelligence behind Cosmonus. Tell me what you're trying to solve, and let's explore what's possible.",
  /** The greeting, recorded once so it is instant and uses no quota. Re-record after any change: see wiki/voice-agent.md. */
  greetingAudio: "/media/voice-agent/greeting.mp3",
  /**
   * How the voice says things, for speech only; the page always shows the normal spelling. Write the right-hand side the way
   * it should sound. Applied top to bottom.
   */
  pronunciation: [
    [/\bhello@cosmonus\.com\b/gi, "hello at Cosmonus dot com"],
    [/\bStayOnMap\b/gi, "Stay On Map"],
    [/\bHappenous\b/gi, "Happen-us"],
    [/\bStayScore\b/gi, "Stay Score"],
    [/\bTrustScore\b/gi, "Trust Score"],
    [/\bBHK\b/g, "B H K"],
    [/\bPGs\b/g, "P Gs"],
    [/₹\s?([\d,]+)/g, "$1 rupees"],
    [/\s[—–]\s/g, ", "],
  ] as [RegExp, string][],
  /** The card beside the products on the home page. */
  card: {
    title: "Ask Cosmonus AI",
    /** Asked as written when tapped, and answered aloud. Two, so the words stay level with the cards beside them. */
    questions: ["How do I rent without a broker?", "Could you build an app for us?"],
    aloud: "(answered out loud)",
    placeholder: "Type or talk",
  },
  launcher: "Talk to Cosmonus",
  /** Always on screen, so keep it one line. The full explanation is on the Privacy page. */
  privacy: "Uses Google Gemini. AI can be wrong.",
  privacyLink: "Privacy",
  start: "Start talking",
  type: "Type",
  resume: "Keep talking",
  /** The same button when there is no microphone to go back to. */
  stop: "Stop",
  placeholder: "Type a message",
  status: { idle: "Ready", connecting: "Waiting for the microphone", listening: "Listening", thinking: "Thinking", speaking: "Speaking" },
  /** What pressing the orb or the microphone does, by state. */
  press: {
    idle: "Start talking",
    connecting: "Cancel",
    listening: "Finish speaking",
    thinking: "Stop and listen",
    speaking: "Interrupt and speak",
  },
  notices: {
    rate_limited: "You've reached the limit for now. Please try again a little later, or write to us from the contact page.",
    busy: "I'm speaking with a lot of people right now. Please try again in a minute.",
    not_configured: "I'm not connected yet. You can reach the team from the contact page.",
    offline: "I can't reach the network. Check your connection and try again.",
    unavailable: "I couldn't form an answer just then. Please try again, or write to us from the contact page.",
    denied: "Microphone access is off. Allow it in your browser's site settings to talk, or type instead.",
    missing: "I can't find a microphone. You can type instead.",
    unsupported: "This browser can't share the microphone here. You can type, and I'll answer aloud.",
    unheard: "I didn't hear anything. Check that the right microphone is on, then try again, or type instead.",
    silent: "Your microphone is on, but no sound is coming through. Check which one your browser is using, or type instead.",
    speech: "Speech recognition isn't available right now. You can type instead.",
  },
};
