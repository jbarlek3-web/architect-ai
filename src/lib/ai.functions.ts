import { createServerFn } from "@tanstack/react-start";
import { SYSTEM_PROMPT } from "@/app/lib";
import type { PaReport } from "@/app/types";
import { underwritePa } from "@/lib/pa-underwrite.server";

export const underwriteAddress = createServerFn({ method: "POST" })
  .validator((input: { address?: string; lat?: number; lng?: number }) => input)
  .handler(async ({ data }) => {
    return underwritePa(data);
  });

export const askArchitect = createServerFn({ method: "POST" })
  .validator((input: { messages: Array<{ role: string; content: string }>; context?: string }) => input)
  .handler(async ({ data }) => {
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) {
      return { ok: true as const, demo: true, text: "" };
    }

    const res = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "grok-4.5",
        temperature: 0.4,
        max_tokens: 900,
        messages: [
          {
            role: "system",
            content: `${SYSTEM_PROMPT}${data.context ? `\n${data.context}` : ""}`,
          },
          ...data.messages.filter((m) => m.role === "user" || m.role === "assistant"),
        ],
      }),
    });

    if (!res.ok) {
      return { ok: false as const, demo: false, error: `xAI API error ${res.status}`, text: "" };
    }

    const body = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    return {
      ok: true as const,
      demo: false,
      text: body.choices?.[0]?.message?.content ?? "",
    };
  });

export type UnderwriteResult = PaReport;
