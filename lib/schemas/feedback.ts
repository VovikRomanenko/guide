export const MAX_RATING = 5;

/** 4–5 stars: just thank them. 1–3: ask what went wrong. */
export const isPositiveRating = (rating: number) => rating >= 4;

export type Feedback = {
  /** 1…MAX_RATING */
  rating: number;
  /** Only for a low rating, and optional even then: the stars alone are worth keeping. */
  comment?: string;
};
