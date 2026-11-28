/**
 * The article only grows at the end while streaming, so the index is a stable id.
 * `prefix` keeps blocks of different streams apart: "b3" in the article, "q3" in the follow-up answer
 * (pictures are saved by this id).
 */
export const blockId = (index: number, prefix: BlockIdPrefix = "b") => `${prefix}${index}`;

export type BlockIdPrefix = "b" | "q";
