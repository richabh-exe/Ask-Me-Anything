import type { PublicProfile, Question } from "./types";

/*
 * The /@demo sample page. Every line here was written by the Poocho team as
 * an example and the page says so. These are never shown in an inbox.
 */
export const SAMPLE_PROFILE: PublicProfile = {
  handle: "demo",
  displayName: "Sample page",
  prompt: "Ask me anything about making reels",
  mode: "choice",
  paused: false,
};

const clean = { score: 0, categories: [], flagged: false, supportCard: false };

export const SAMPLE_ANSWERS: Question[] = [
  {
    id: "sample-1",
    handle: "demo",
    body: "How did you get comfortable on camera?",
    createdAt: 0,
    status: "answered",
    moderation: clean,
    answer: {
      body: "I recorded voice notes for a friend first. When I filmed the same story later, I imagined I was talking to her.",
      template: "ink",
      isPublic: true,
      answeredAt: 3,
    },
  },
  {
    id: "sample-2",
    handle: "demo",
    body: "What do you use for lighting?",
    createdAt: 0,
    status: "answered",
    moderation: clean,
    answer: {
      body: "A window and a white sheet on the other side of my desk. The sheet bounces light back onto my face.",
      template: "notebook",
      isPublic: true,
      answeredAt: 2,
    },
  },
  {
    id: "sample-3",
    handle: "demo",
    body: "Where do your ideas come from?",
    createdAt: 0,
    status: "answered",
    moderation: clean,
    answer: {
      body: "The comments. If two people ask about the same detail, it gets its own video.",
      template: "haldi",
      isPublic: true,
      answeredAt: 1,
    },
  },
];
