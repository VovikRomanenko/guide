/**
 * Input limits shared by the client (fields) and the server (what it accepts) —
 * one value, so the two can't drift apart and silently cut text.
 */

/** The request typed on the home page. */
export const MAX_REQUEST_LENGTH = 500;

/** A free-text answer ("Something else…") to a clarifying question. */
export const MAX_ANSWER_LENGTH = 200;

/** The one follow-up question under a finished guide. */
export const MAX_QUESTION_LENGTH = 300;

/** "What didn't you like?" under a low rating. */
export const MAX_FEEDBACK_LENGTH = 1000;

/**
 * Server-side bounds for what the client sends back from the questions step. Looser than the fields:
 * a multi-pick answer joins up to MAX_OPTIONS options plus the free text; the questions come from the model.
 * They only stop forged bodies (a huge prompt billed to us), never a real flow.
 */
export const MAX_SENT_ANSWER_LENGTH = 1500;
export const MAX_SENT_QUESTION_LENGTH = 500;

/** POST /api/image: the illustrator prompt and alt text of an image block, written by the model. */
export const MAX_IMAGE_PROMPT_LENGTH = 2000;
export const MAX_IMAGE_ALT_LENGTH = 300;
