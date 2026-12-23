const SEASON_PAGE_BACKGROUNDS = {
  winter: "#eff8ff",
  spring: "#effbf6",
  summer: "#fff5ef",
  autumn: "#fff3e8",
};

const season = new URLSearchParams(window.location.search).get("season");
document.documentElement.style.setProperty(
  "--page-bg",
  SEASON_PAGE_BACKGROUNDS[season] || SEASON_PAGE_BACKGROUNDS.winter,
);

const seasonIcons = {
  winter: "❄️",
  spring: "🌸",
  summer: "☀️",
  autumn: "🎃",
};
const iconLayer = document.createElement("div");
iconLayer.className = "season-icon-layer";
iconLayer.setAttribute("aria-hidden", "true");

for (let index = 0; index < 28; index += 1) {
  const icon = document.createElement("span");
  icon.className = "season-icon";
  icon.textContent = seasonIcons[season] || seasonIcons.winter;
  icon.style.setProperty("--icon-x", `${Math.random() * 100}%`);
  icon.style.setProperty("--icon-y", `${Math.random() * 100}%`);
  icon.style.setProperty("--icon-size", `${26 + Math.random() * 40}px`);
  icon.style.setProperty("--icon-rotation", `${Math.random() * 360}deg`);
  iconLayer.append(icon);
}

document.body.append(iconLayer);
