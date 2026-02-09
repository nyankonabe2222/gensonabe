


// ==============================
// 元素周期表レイアウト
// ==============================

export const PERIODIC_TABLE = [
  ["H","","","","","","","","","","","","","","","","","He"],
  ["Li","Be","","","","","","","","","","","B","C","N","O","F","Ne"],
  ["Na","Mg","","","","","","","","","","","Al","Si","P","S","Cl","Ar"],
  ["K","Ca","Sc","Ti","V","Cr","Mn","Fe","Co","Ni","Cu","Zn","Ga","Ge","As","Se","Br","Kr"],
  ["Rb","Sr","Y","Zr","Nb","Mo","Tc","Ru","Rh","Pd","Ag","Cd","In","Sn","Sb","Te","I","Xe"],
  ["Cs","Ba","La","Hf","Ta","W","Re","Os","Ir","Pt","Au","Hg","Tl","Pb","Bi","Po","At","Rn"],
  ["Fr","Ra","Ac","Rh","Db","Sg","Bh","Hs","Mt","Ds","Rg","Cn","Nh","Fl","Mc","Lv","Ts","Og"]
];

// ==============================
// 取得済み元素の保存・取得
// ==============================

const STORAGE_KEY = "OWNED_ELEMENTS";

// 取得済み一覧を取得
export function getOwnedElements() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
}

// 元素をコレクションに追加
export function addToCollection(symbol) {
  const owned = getOwnedElements();

  if (!owned.includes(symbol)) {
    owned.push(symbol);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(owned));
  }
}


