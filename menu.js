
import { loadPage } from "./loader.js";
import { updateScoreView} from "./score.js";

export function initMenuPage() {
	updateScoreView();

  const fsBtn = document.getElementById("FULLSCREEN_BTN");
  if (fsBtn) {
    fsBtn.addEventListener("click", () => {
      const elem = document.documentElement;
      if (!document.fullscreenElement) {
        elem.requestFullscreen();
      } else {
        document.exitFullscreen();
      }
    });
  }
}


