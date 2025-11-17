export function generateMfaCode(secret: string) {
  const timestamp = Math.floor(Date.now() / 30000);
  const raw = `${secret}-${timestamp}`;
  const hash = Array.from(raw).reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return (hash % 1000000).toString().padStart(6, "0");
}
