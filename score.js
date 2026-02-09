
export const SCORE_KEY = "GENSONABE_SCORE";
export const COST = 100;

export function getScore() {
  return Number(localStorage.getItem(SCORE_KEY) || 0);
}

export function setScore(v) {
  localStorage.setItem(SCORE_KEY, v);
}

export function addScore(v) {
  setScore(getScore() + v);
}

export function updateScoreView() {
  const list = document.querySelectorAll(".SCORE_VIEW");
  const score = getScore();
  list.forEach(el => el.textContent = score);
}


