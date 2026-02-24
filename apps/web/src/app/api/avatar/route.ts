export const runtime = "nodejs";

export async function POST(request: Request) {
  void request;
  return new Response("Generación de avatar desactivada.", {
    status: 410,
    headers: { "content-type": "text/plain; charset=utf-8" }
  });
}

