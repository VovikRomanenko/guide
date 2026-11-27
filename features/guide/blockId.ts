/** The article only grows at the end while streaming, so the index is a stable id. */
export const blockId = (index: number) => `b${index}`;
