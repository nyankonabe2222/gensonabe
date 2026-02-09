
import { ELEMENTS } from './genso.js';
import { addScore, updateScoreView } from './score.js';

let correctSymbol = "";
let dragTarget = null;
let missCount = 0;


const CORRECT_FACES = [
    "image/nyankonabe_wink.webp",
    "image/nyankonabe_ku.webp",
    "image/nyankonabe_warau.webp"
];

export function initGamePage() {
    updateScoreView();
    createInitialCards();
    nextProblem();
	initSettingMenu(); // 新規追加

    const fsBtn = document.getElementById("FULLSCREEN_BTN");
    if(fsBtn){
        fsBtn.addEventListener("click", () => {
            const elem = document.documentElement;
            if (!document.fullscreenElement) elem.requestFullscreen();
            else document.exitFullscreen();
        });
    }

}

function initSettingMenu() {
    const settingBtn = document.getElementById("SETTING_BTN");
    const menu = document.getElementById("SETTING_MENU");

    if(settingBtn && menu){
        settingBtn.addEventListener("click", (e) => {
            menu.classList.toggle("show");
            e.stopPropagation(); // ボタン自体のクリックで document イベントを止める
        });

        // メニュー外をクリックしたら閉じる
        document.addEventListener("click", (e) => {
            if (!menu.contains(e.target) && e.target !== settingBtn) {
                menu.classList.remove("show");
            }
        });
    }    // 背景切り替え
    const bgBtns = document.querySelectorAll(".BG_BTN");
    const bgEl = document.getElementById("BG");
    if(bgEl){
        bgBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                const val = btn.dataset.bg;
                switch(val){
                    case "1": bgEl.src = "image/sora.webp"; break;
                    case "2": bgEl.src = "image/yugata.webp"; break;
                    case "3": bgEl.src = "image/yoru.webp"; break;
                }
            });
        });
    }
}


// 初回のみカードを生成
function createInitialCards() {
    const CARDS = document.getElementById("CARDS");
    if(!CARDS) return;
    CARDS.innerHTML = "";

    for(let i=0; i<4; i++){
        const img = document.createElement("img");
        img.classList.add("Card");
        img.draggable = true;
        addCardEvents(img);
        CARDS.appendChild(img);
    }
}

// 次の問題
export function nextProblem() {
    const idx = Math.floor(Math.random() * ELEMENTS.length);
    const element = ELEMENTS[idx];
    correctSymbol = element.symbol;

    const questionEl = document.getElementById("QUESTION");
    if(questionEl) questionEl.textContent = `${element.name}を置いてね！`;

    // カードの画像とdatasetを更新する
    const CARDS = document.getElementById("CARDS");
    if(!CARDS) return;

    let choices = [correctSymbol];
    while(choices.length < 4){
        const r = ELEMENTS[Math.floor(Math.random() * ELEMENTS.length)].symbol;
        if(!choices.includes(r)) choices.push(r);
    }
    shuffle(choices);

    const imgs = CARDS.querySelectorAll("img.Card");
    imgs.forEach((img, i) => {
        img.src = `card/genso${choices[i]}.png`;
        img.dataset.symbol = choices[i];
        img.style.visibility = "visible"; // 前回の非表示解除
    });
}

// ドラッグ処理
function addCardEvents(img) {
    img.addEventListener("pointerdown", e => {
        e.preventDefault();
        if(dragTarget) return; // すでにドラッグ中は無視

        dragTarget = img.cloneNode(true);
        dragTarget.style.position = "fixed";
        dragTarget.style.zIndex = 1000;
        document.body.appendChild(dragTarget);

        // 元カードを非表示
        img.style.visibility = "hidden";
        dragTarget.dataset.originSymbol = img.dataset.symbol;

        moveAt(e.clientX, e.clientY);

        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
    });

    function moveAt(x, y){
        if(!dragTarget) return;
        dragTarget.style.left = x - dragTarget.width/2 + "px";
        dragTarget.style.top = y - dragTarget.height/2 + "px";
    }

    function onMove(e){ moveAt(e.clientX, e.clientY); }

    function onUp(e){
        if(!dragTarget) return;

        const originSymbol = dragTarget.dataset.originSymbol;
        const originCard = Array.from(document.querySelectorAll("img.Card"))
                                .find(c => c.dataset.symbol === originSymbol);

        const dropZone = document.getElementById("DROP_ZONE");
        const dropRect = dropZone.getBoundingClientRect();
        const cardRect = dragTarget.getBoundingClientRect();
        const isOverlap = !(cardRect.right < dropRect.left ||
                            cardRect.left > dropRect.right ||
                            cardRect.bottom < dropRect.top ||
                            cardRect.top > dropRect.bottom);

        const charEl = document.getElementById("CHAR");

        if(isOverlap){

if(originSymbol === correctSymbol){

    // 正解時キャラ画像をランダムに変更
    const randFace =
        CORRECT_FACES[Math.floor(Math.random() * CORRECT_FACES.length)];
		charEl.src = randFace;

		missCount = 0;
		addScore(10);
		updateScoreView();
		nextProblem(); // 正解したら次の問題へ
		    originCard.style.visibility = "visible";
		}else {
				missCount++;

				if(missCount === 1){
					charEl.src = "image/nyankonabe_aozame.webp";
				} else{
					charEl.src = "image/nyankonabe_gan.webp";
				}

                addScore(-10);
                updateScoreView();
                originCard.style.visibility = "visible"; // ドロップ失敗でも戻す
            }
        } else {
            // ドロップゾーン外なら元カードを戻す
            if(originCard) originCard.style.visibility = "visible";
        }

        dragTarget.remove();
        dragTarget = null;

        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
    }
}

// シャッフル
function shuffle(array){
    for(let i=array.length-1;i>0;i--){
        const j = Math.floor(Math.random()*(i+1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}



