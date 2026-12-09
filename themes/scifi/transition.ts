// How this theme covers the screen when moving between pages.
import type { Transition } from "../registry";

const transition: Transition = { kind: "doors", swapAt: 450, total: 1000, label: true };

export default transition;
