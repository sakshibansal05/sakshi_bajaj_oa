export default function parseInput(raw) {
  return raw
    .split(/[\n,]+/)
    .map((item) =>
      item
        .trim()
        .replace(/^["']|["']$/g, "")
        .trim()
    )
    .filter(Boolean);
}