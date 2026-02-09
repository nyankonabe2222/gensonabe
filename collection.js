
import { ELEMENTS } from "./genso.js";
import { getOwnedElements } from "./collection_data.js";

export function initCollectionPage() {

    const fsBtn = document.getElementById("FULLSCREEN_BTN");
    if(fsBtn){
        fsBtn.addEventListener("click", () => {
            const elem = document.documentElement;
            if (!document.fullscreenElement) elem.requestFullscreen();
            else document.exitFullscreen();
        });
    }

    // 🔹 取得率更新
    const ownedCountEl = document.getElementById("OWNED_COUNT");
    const owned = getOwnedElements();
    if(ownedCountEl){
        ownedCountEl.textContent = `取得率${owned.length}/${ELEMENTS.length}`;
    }

    const table = document.getElementById("PERIODIC_TABLE");
    if (!table) return;

    table.innerHTML = "";

    // 🔑 高速検索用マップ
    const elementMap = {};
    ELEMENTS.forEach(e => {
        elementMap[`${e.row}-${e.col}`] = e;
    });


for (let row = 1; row <= 9; row++) {
    for (let col = 1; col <= 18; col++) {

        const slot = document.createElement("div");
        slot.className = "element-slot";

        // ランタノイド・アクチノイドの文字を追加
        if (row === 6 && col === 3) {
            slot.textContent = "ランタノイド";
            slot.classList.add("label-slot", "yusei-magic-regular"); // CSSで文字の見た目調整用
        } else if (row === 7 && col === 3) {
            slot.textContent = "アクチノイド";
            slot.classList.add("label-slot", "yusei-magic-regular");
        }

        const elm = elementMap[`${row}-${col}`];

        if (elm && getOwnedElements().includes(elm.symbol)) {
            slot.classList.add("owned", elm.rarity);

            const img = document.createElement("img");
            img.src = `card/genso${elm.symbol}.png`;
            img.alt = elm.name;
            slot.appendChild(img);
        }

        table.appendChild(slot);
    }
}

}


