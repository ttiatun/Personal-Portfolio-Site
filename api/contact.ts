import type { IncomingMessage, ServerResponse } from "http";
import { z } from "zod";

type JsonRequest = IncomingMessage & {
  body?: unknown;
};

let contactIdCounter = 1;

const contactMessageSchema = z.object({
  name: z.string().min(1),
  email: z.string().min(1),
  budget: z.string().nullish().default(""),
  message: z.string().min(1),
});

function sendJson(res: ServerResponse, statusCode: number, body: unknown) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(body));
}

async function readJsonBody(req: JsonRequest): Promise<unknown> {
  if (req.body !== undefined) {
    return typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  }

  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }

  const rawBody = Buffer.concat(chunks).toString("utf8");
  return rawBody ? JSON.parse(rawBody) : {};
}

export default async function handler(req: JsonRequest, res: ServerResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return sendJson(res, 405, { error: "Method Not Allowed" });
  }

  try {
    const body = await readJsonBody(req);
    const parsed = contactMessageSchema.safeParse(body);

    if (!parsed.success) {
      return sendJson(res, 400, { error: parsed.error.flatten() });
    }

    const message = {
      ...parsed.data,
      budget: parsed.data.budget ?? "",
      id: contactIdCounter++,
    };

    return sendJson(res, 200, { success: true, id: message.id });
  } catch {
    return sendJson(res, 400, { error: "Invalid JSON body" });
  }
}
