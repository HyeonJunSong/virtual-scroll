export const estimateHeight = (text: string) => {
  const baseHeight = 45;
  const charsPerLine = 40;
  const lineHeight = 22;
  const numLines = Math.ceil(text.length / charsPerLine);
  return baseHeight + numLines * lineHeight;
};
