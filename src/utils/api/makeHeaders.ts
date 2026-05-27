export default function makeHeaders(headers: Headers | Record<string, string>) {
  if (headers instanceof Headers) {
    return headers;
  }
  return new Headers(headers);
}
