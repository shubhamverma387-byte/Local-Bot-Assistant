import { z } from "zod";
import { insertMessageSchema, messages } from "./schema";

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  chat: {
    send: {
      method: "POST" as const,
      path: "/api/chat",
      input: z.object({
        message: z.string().min(1),
      }),
      responses: {
        200: z.object({
          message: z.string(),
          role: z.literal("assistant"),
          createdAt: z.string(), // serialization
        }),
        500: errorSchemas.internal,
      },
    },
    history: {
      method: "GET" as const,
      path: "/api/chat",
      responses: {
        200: z.array(z.custom<typeof messages.$inferSelect>()),
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type ChatResponse = z.infer<typeof api.chat.send.responses[200]>;
