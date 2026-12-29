// Shared by the contact form and its API route.
// Vercel rejects request bodies over 4.5 MB, so keep the total below that.
export const maxFiles = 3;
export const maxTotalBytes = 4 * 1024 * 1024;
export const allowedExtensions = ["pdf", "doc", "docx", "jpg", "jpeg", "png"];

export function checkFiles(files: { name: string; size: number }[]) {
  if (files.length > maxFiles) return `En fazla ${maxFiles} dosya ekleyebilirsiniz.`;
  if (files.some((file) => !allowedExtensions.includes(file.name.split(".").pop()?.toLowerCase() ?? ""))) {
    return "Yalnızca PDF, Word, JPG ve PNG dosyaları ekleyebilirsiniz.";
  }
  if (files.reduce((total, file) => total + file.size, 0) > maxTotalBytes) {
    return "Dosyaların toplam boyutu en fazla 4 MB olabilir.";
  }
  return "";
}
