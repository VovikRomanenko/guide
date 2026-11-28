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
