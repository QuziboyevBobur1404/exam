export const getFileUrl = (filename: string, folder = "general") =>
  `/uploads/${folder}/${filename}`;
