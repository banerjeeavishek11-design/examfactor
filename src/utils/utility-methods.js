export const generateUniqueFilename = (filename) => {
  const timestamp = new Date().getTime();
  const extension = filename.split('.').pop();
  return `${filename
    .split('.')
    .slice(0, -1)
    .join('.')}_${timestamp}.${extension}`;
};
