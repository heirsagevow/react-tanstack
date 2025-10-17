export function getExtension(fileName: string): string {
  const lastDotIndex = fileName.lastIndexOf(".");
  if (lastDotIndex === -1) {
    return "";
  }
  return fileName.slice(lastDotIndex).toLowerCase();
}

export function getContentType(fileName: string): string {
  const fileExt = getExtension(fileName);

  if (fileExt === ".pdf") {
    return "application/pdf";
  }
  if ([".jpg", ".jpeg", ".png", ".tiff"].includes(fileExt)) {
    return "image/jpeg";
  }
  if (fileExt === ".tiff") {
    return "image/tiff";
  }
  if (fileExt === ".png") {
    return "image/png";
  }
  if (fileExt === ".xls") {
    return "application/vnd.ms-excel";
  }
  if ([".doc", ".docx"].includes(fileExt)) {
    return "application/vnd.ms-word";
  }
  if (fileExt === ".xlsx") {
    return "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
  }
  return "application/octet-stream";
}
