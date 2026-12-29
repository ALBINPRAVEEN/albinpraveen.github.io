// System theme by default; the button cycles System, Light, Dark.
(() => {
  const dark = matchMedia("(prefers-color-scheme: dark)"), names = ["system", "light", "dark"];
  let choice = "system";
  try { choice = localStorage.getItem("theme") || "system"; } catch {}
  if (!names.includes(choice)) choice = "system";
  const apply = () => {
    document.documentElement.dataset.theme = choice === "system" ? (dark.matches ? "dark" : "light") : choice;
    const b = document.getElementById("theme");
    if (b) { b.textContent = { system: "◐", light: "☀", dark: "☾" }[choice]; b.setAttribute("aria-label", "Theme: " + choice); b.title = "Theme: " + choice; }
  };
  apply(); dark.addEventListener("change", apply);
  document.addEventListener("DOMContentLoaded", () => {
    apply();
    document.getElementById("theme").addEventListener("click", () => {
      choice = names[(names.indexOf(choice) + 1) % 3];
      try { localStorage.setItem("theme", choice); } catch {}
      apply();
    });
  });
})();
