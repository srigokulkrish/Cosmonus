/** Shared by the agent's two endpoints. */

export function fail(error: string, status: number, retryAfter?: number) {
  return Response.json(
    { error, ...(retryAfter ? { retryAfter } : {}) },
    { status, headers: { "Cache-Control": "no-store", ...(retryAfter ? { "Retry-After": String(retryAfter) } : {}) } },
  );
}

/** Only pages of this site may call the endpoints. Browsers always send Origin on a POST. */
export function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export function visitorOf(request: Request): string {
  return request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
}

/** The body as text, abandoned as soon as it passes `max`, whatever Content-Length says. */
export async function readBody(request: Request, max: number): Promise<string | null> {
  if (!request.body) return null;
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let text = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return text + decoder.decode();
    size += value.byteLength;
    if (size > max) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
}

/** Gemini's server-sent events → whatever `read` takes from each one. `end` may add a last piece. */
export function fromEvents<T>(upstream: ReadableStream<Uint8Array>, read: (event: T) => Uint8Array | undefined, end?: () => Uint8Array | undefined) {
  const decoder = new TextDecoder();
  let buffer = "";
  const line = (l: string, out: TransformStreamDefaultController<Uint8Array>) => {
    if (!l.startsWith("data:")) return;
    try {
      const piece = read(JSON.parse(l.slice(5)) as T);
      if (piece?.length) out.enqueue(piece);
    } catch {
      // Not a complete JSON event: skip it.
    }
  };
  return upstream.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(bytes, out) {
        buffer += decoder.decode(bytes, { stream: true });
        const lines = buffer.split(/\r?\n/);
        buffer = lines.pop() ?? "";
        for (const l of lines) line(l, out);
      },
      flush(out) {
        line(buffer, out);
        const last = end?.();
        if (last) out.enqueue(last);
      },
    }),
  );
}
