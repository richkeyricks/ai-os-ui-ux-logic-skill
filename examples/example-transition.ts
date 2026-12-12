type WindowState = "closed" | "active" | "open" | "minimized";

export function dockClick(state: WindowState): WindowState {
  // A second click focuses; it never duplicates a window.
  if (state === "closed") return "active";
  if (state === "open" || state === "minimized") return "active";
  return "minimized";
}
