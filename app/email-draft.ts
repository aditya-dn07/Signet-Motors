type Attachment = { filename: string; contentType: string; base64: string };
const safeHeader = (value: string) => value.replace(/[\r\n]/g, " ");
export function toBase64(bytes: Uint8Array) {
  let binary = "";
  for (let index = 0; index < bytes.length; index += 16384) binary += String.fromCharCode(...bytes.subarray(index, index + 16384));
  return btoa(binary);
}
const wrapped = (base64: string) => base64.match(/.{1,76}/g)?.join("\r\n") || "";
const encoded = (text: string) => toBase64(new TextEncoder().encode(text));
export function validateVehiclePhotos(files: { size: number; type: string }[]) {
  if (files.length < 4 || files.length > 5) return "Please choose 4 or 5 vehicle photos.";
  if (files.some(file => !["image/jpeg", "image/png", "image/webp"].includes(file.type))) return "Use JPG, PNG or WebP photos.";
  if (files.some(file => file.size > 2 * 1024 * 1024)) return "Each vehicle photo must be 2MB or smaller.";
  return "";
}
export function buildEmailDraft({ from, subject, body, attachments, boundary = `signet-${crypto.randomUUID()}` }: { from: string; subject: string; body: string; attachments: Attachment[]; boundary?: string }) {
  const parts = ["X-Unsent: 1", "To: signetnz2011@gmail.com", `From: ${safeHeader(from)}`, `Subject: =?UTF-8?B?${encoded(safeHeader(subject))}?=`, "MIME-Version: 1.0", `Content-Type: multipart/mixed; boundary="${boundary}"`, "", `--${boundary}`, "Content-Type: text/plain; charset=UTF-8", "Content-Transfer-Encoding: base64", "", wrapped(encoded(body))];
  attachments.forEach((file, index) => {
    const type = ["image/jpeg", "image/png", "image/webp"].includes(file.contentType) ? file.contentType : "application/octet-stream";
    const extension = type === "image/jpeg" ? "jpg" : type === "image/png" ? "png" : type === "image/webp" ? "webp" : "bin";
    const filename = encodeURIComponent(safeHeader(file.filename)).replace(/'/g, "%27");
    parts.push(`--${boundary}`, `Content-Type: ${type}`, "Content-Transfer-Encoding: base64", `Content-Disposition: attachment; filename="vehicle-photo-${index + 1}.${extension}"; filename*=UTF-8''${filename}`, "", wrapped(file.base64));
  });
  parts.push(`--${boundary}--`, "");
  return parts.join("\r\n");
}
