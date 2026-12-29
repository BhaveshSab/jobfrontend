export function apiJson(data: unknown, status = 200, headers: HeadersInit = {}) {
  return Response.json(data, {
    status,
    headers: { "Cache-Control": "no-store", ...headers },
  });
}

export function errorJson(message: string, status = 400, headers: HeadersInit = {}) {
  return apiJson({ error: message }, status, headers);
}

export function noStoreHeaders() {
  return { "Cache-Control": "no-store" };
}
