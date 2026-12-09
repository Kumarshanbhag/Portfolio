// How this theme covers the screen when moving between pages.
import type { Transition } from "../registry";

const transition: Transition = { kind: "flick", swapAt: 200, total: 520, label: true };

export default transition;
