import { useEffect, useState } from "react";
import { readStorageJson, writeStorageJson } from "@/lib/storage";
import {
  CUSTOMER_AI_AVATARS,
  CUSTOMER_AI_INITIAL_MESSAGES,
  CUSTOMER_AI_INITIAL_PROFILE,
  CUSTOMER_AI_INITIAL_STAGES,
  CUSTOMER_AI_STORAGE_KEY,
} from "../customerAiData";

function createInitialState() {
  return {
    profile: CUSTOMER_AI_INITIAL_PROFILE,
    stages: CUSTOMER_AI_INITIAL_STAGES,
    messages: CUSTOMER_AI_INITIAL_MESSAGES,
  };
}

function hydrateCustomerAiState() {
  const fallback = createInitialState();
  const saved = readStorageJson(CUSTOMER_AI_STORAGE_KEY, null);
  if (!saved || typeof saved !== "object") {
    return fallback;
  }

  return {
    profile: {
      ...CUSTOMER_AI_INITIAL_PROFILE,
      ...(saved.profile || {}),
      interests: Array.isArray(saved.profile?.interests)
        ? saved.profile.interests
        : CUSTOMER_AI_INITIAL_PROFILE.interests,
    },
    stages: Array.isArray(saved.stages) && saved.stages.length > 0
      ? saved.stages
      : CUSTOMER_AI_INITIAL_STAGES,
    messages: Array.isArray(saved.messages) && saved.messages.length > 0
      ? saved.messages
      : CUSTOMER_AI_INITIAL_MESSAGES,
  };
}

export function getCustomerAiAvatar(avatarId) {
  return (
    CUSTOMER_AI_AVATARS.find((avatar) => avatar.id === avatarId) ||
    CUSTOMER_AI_AVATARS[1]
  );
}

/**
 * Local-storage backed state hook for Customer AI.
 * Structured so reads/writes can later be swapped for /api/customer-ai calls
 * without changing downstream UI components.
 */
export function useCustomerAiState() {
  const [state, setState] = useState(hydrateCustomerAiState);

  useEffect(() => {
    writeStorageJson(CUSTOMER_AI_STORAGE_KEY, state);
  }, [state]);

  const createCustomerAiProfile = ({ name, avatarId }) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        name: trimmed,
        avatarId: avatarId || prev.profile.avatarId,
        isCreated: true,
      },
    }));
  };

  const updateCustomerAiProfile = (updates) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        ...updates,
      },
    }));
  };

  const updateCustomerAiStepNote = (stageId, stepId, noteText) => {
    setState((prev) => ({
      ...prev,
      stages: prev.stages.map((stage) => {
        if (stage.id !== stageId) return stage;
        return {
          ...stage,
          steps: stage.steps.map((step) =>
            step.id === stepId ? { ...step, note: noteText } : step
          ),
        };
      }),
    }));
  };

  const appendCustomerAiMessage = (message) => {
    setState((prev) => ({
      ...prev,
      messages: [...prev.messages, message],
    }));
  };

  return {
    profile: state.profile,
    stages: state.stages,
    messages: state.messages,
    createCustomerAiProfile,
    updateCustomerAiProfile,
    updateCustomerAiStepNote,
    appendCustomerAiMessage,
  };
}

/**
 * STUB: Replace this function with a real backend API call (e.g. POST /api/customer-ai/chat)
 * when the LLM provider and backend endpoints are ready.
 */
export async function sendCustomerAiChatMessage({ profile, userMessage }) {
  const query = userMessage.toLowerCase();
  const personaName = profile?.name || "Maya";
  const area = profile?.location || "Hyderabad";

  let reply = `As ${personaName}, I'd love quick clarity on prices and bestsellers before walking in. That makes choosing with friends super easy!`;

  if (query.includes("wait") || query.includes("bother") || query.includes("slow")) {
    reply = `The 20-minute wait felt long without updates. A quick live ETA or mini table game while waiting would make me way happier.`;
  } else if (query.includes("pick") || query.includes("why") || query.includes("discover")) {
    reply = `I saw a viral crunchy dragon roll reel and noticed the 4.6★ Google rating near ${area}, which convinced me to try it out.`;
  } else if (query.includes("revisit") || query.includes("return") || query.includes("back")) {
    reply = `A friendly WhatsApp thank-you with a small comeback perk or weekend group combo would definitely bring me and my friends back.`;
  } else if (query.includes("social") || query.includes("instagram") || query.includes("reel")) {
    reply = `Short reels showing fresh plating and real customer reactions work way better for me than static menu posters.`;
  }

  return {
    id: `msg-assistant-${Date.now()}`,
    role: "assistant",
    text: reply,
    isMocked: true,
  };
}
