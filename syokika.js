
// syokika.js
export function initSyokika() {
  const btnInit = document.getElementById("BTN_SYOKIKA");
  const confirmBox = document.getElementById("CONFIRM_RESET");
  const btnOk = document.getElementById("BTN_RESET_OK");
  const btnCancel = document.getElementById("BTN_RESET_CANCEL");


    const fsBtn = document.getElementById("FULLSCREEN_BTN");
    if(fsBtn){
        fsBtn.addEventListener("click", () => {
            const elem = document.documentElement;
            if (!document.fullscreenElement) elem.requestFullscreen();
            else document.exitFullscreen();
        });
    }


  if (!btnInit) return;

  btnInit.addEventListener("click", () => {
    confirmBox.classList.remove("hidden");
  });

  btnCancel?.addEventListener("click", () => {
    confirmBox.classList.add("hidden");
  });

  btnOk?.addEventListener("click", () => {
    // ★ localhost全削除
    localStorage.clear();
    location.reload();
  });
}


