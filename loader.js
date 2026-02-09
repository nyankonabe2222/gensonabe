
import { initGachaPage } from './gacha.js';
import { initGamePage } from './game.js';
import { initCollectionPage } from "./collection.js";
import { initSyokika } from "./syokika.js";
import { initMenuPage } from "./menu.js";

let isLoading = false; // 読み込み中かどうか
let bgmAudio = null;    // BGM用オーディオ
let currentBGM = "";



// =========================
// ウィンドウリサイズ対応
// =========================
function resizeGame() {
    const baseW = 450;
    const baseH = 850;
    const frame = document.getElementById("GAME_FRAME");
    const wrapper = document.getElementById("GAME_WRAPPER");
    if (!frame || !wrapper) return;

    const scaleX = frame.clientWidth / baseW;
    const scaleY = frame.clientHeight / baseH;
    const scale = Math.min(scaleX, scaleY);
    wrapper.style.transform = `translate(-50%, -50%) scale(${scale})`;
}
window.addEventListener("resize", resizeGame);

// =========================
// BGM再生関数
// =========================

function playBGM(src) {
    // Audioが未作成なら作る
    if (!bgmAudio) {
        bgmAudio = new Audio(src);
        bgmAudio.loop = true;
        bgmAudio.volume = 0.5;
        bgmAudio.play().catch(err => console.warn("BGM再生エラー:", err));
        currentBGM = src;
        return;
    }

    // 同じ曲なら何もしない
    if (currentBGM === src) {
        if (bgmAudio.paused) bgmAudio.play().catch(err => console.warn("BGM再生エラー:", err));
        return;
    }

    // 曲を切り替える場合
    bgmAudio.pause();
    bgmAudio.src = src;   // 既存Audioのsrcを切り替え
    bgmAudio.currentTime = 0;
    bgmAudio.play().catch(err => console.warn("BGM再生エラー:", err));
    currentBGM = src;
}


// =========================
// ページ読み込み
// =========================

export function loadPage(page) {
    if (isLoading) return;
    isLoading = true;

    const content = document.getElementById("content");
    if (!content) {
        isLoading = false;
        return;
    }

    fetch(`./${page}`)
        .then(res => {
            if (!res.ok) throw new Error(res.status);
            return res.text();
        })
        .then(html => {
            content.innerHTML = html;

            requestAnimationFrame(() => {
                initPage();

                if (page === "game.html") {
                    initGamePage();
                    playBGM("./sound/game.mp3");
                } else {
                    if (page === "gacha.html") initGachaPage();
                    if (page === "collection.html") initCollectionPage();
                    if (page === "menu.html") initMenuPage();
                    if (page === "syokika.html") initSyokika();
                    playBGM("./sound/曇った宝石.mp3");
                }
                isLoading = false;
            });
        })
        .catch(err => {
            console.error("ページ読み込み失敗:", err);
            isLoading = false;
        });
}

// =========================
// ページ内ボタン初期化
// =========================
export function initPage() {
    const start = document.getElementById("START_BTN");
    if (start) start.addEventListener("click", () => loadPage("menu.html"));

    const quiz = document.getElementById("PLAY_QUIZ_BTN");
    if (quiz) quiz.addEventListener("click", () => loadPage("game.html"));

    const gacha = document.getElementById("GACHA_BTN");
    if (gacha) gacha.addEventListener("click", () => loadPage("gacha.html"));

    const coll = document.getElementById("COLLECTION_BTN");
    if (coll) coll.addEventListener("click", () => loadPage("collection.html"));

    const back_menu = document.getElementById("MENU_BTN");
    if (back_menu) back_menu.addEventListener("click", () => loadPage("menu.html"));

    const syokika = document.getElementById("BTN_SYOKIKA_TITLE");
    if (syokika) syokika.addEventListener("click", () => loadPage("syokika.html"));

    initSyokika();
}

// =========================
// 初期読み込み
// =========================
window.addEventListener("load", () => {
    resizeGame();
    loadPage("./title.html");
});


