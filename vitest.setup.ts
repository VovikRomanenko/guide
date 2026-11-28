import "@testing-library/jest-dom/vitest";
import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";
import { MotionGlobalConfig } from "motion/react";

// Without Vitest globals, Testing Library can't register its own cleanup: unmount after every test.
afterEach(() => cleanup());

// Animations finish instantly: exit animations would otherwise keep elements around between steps.
MotionGlobalConfig.skipAnimations = true;
