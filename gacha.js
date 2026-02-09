
import { addToCollection } from "./collection_data.js";
import { ELEMENTS } from "./genso.js";
import { getScore, addScore, updateScoreView, COST } from "./score.js";

const PRELOADED_IMAGES = {};
ELEMENTS.forEach(elm => {
    const img = new Image();
    img.src = `card/genso${elm.symbol}.png`;
    PRELOADED_IMAGES[elm.symbol] = img;
});


export function initGachaPage() {

    const fsBtn = document.getElementById("FULLSCREEN_BTN");
    if(fsBtn){
        fsBtn.addEventListener("click", () => {
            const elem = document.documentElement;
            if (!document.fullscreenElement) elem.requestFullscreen();
            else document.exitFullscreen();
        });
    }

	updateScoreView();
    const resultCard = document.getElementById("RESULT_CARD");
    const resultName = document.getElementById("RESULT_NAME");
    const resultDesc = document.getElementById("RESULT_DESC");
    const resultImg = document.getElementById("RESULT_IMG");
    const drawBtn = document.getElementById("GACHA_DRAW_BTN");
    const gachaResult = document.getElementById("GACHA_RESULT");

    if (!resultCard || !resultName || !resultDesc || !resultImg || !drawBtn || !gachaResult) {
        console.error("gacha.html の DOM が揃っていません");
        return;
    }



let hideTimer = null;

function showResult(elm) {
  addToCollection(elm.symbol);

  // ★ 前回の終了処理を完全キャンセル
  if (hideTimer) {
    clearTimeout(hideTimer);
    hideTimer = null;
  }

  gachaResult.classList.remove("hidden");
  gachaResult.classList.add("active");

  resultName.textContent = `${elm.symbol} ${elm.name}`;
  resultDesc.textContent = elm.desc || "元素カードを入手した。";
  resultImg.src = PRELOADED_IMAGES[elm.symbol]?.src || "";

  resultCard.className = "";
  if (elm.group) resultCard.classList.add(elm.group);
  if (elm.rarity) resultCard.classList.add(elm.rarity);

  // 再アニメーション
  void resultCard.offsetWidth;
  resultCard.classList.add("active");

  // ★ 新しいタイマーを登録
  hideTimer = setTimeout(() => {
    resultCard.classList.remove("active");
    gachaResult.classList.add("hidden");
    hideTimer = null;
  }, 2000);
}

    function drawGacha() {
        if (getScore() < COST) {
            alert("ポイントが足りません");
            return;
        }

        addScore(-COST);
        updateScoreView();

        const elm = ELEMENTS[Math.floor(Math.random() * ELEMENTS.length)];
        showResult(elm);
    }

    drawBtn.addEventListener("click", drawGacha);
}


