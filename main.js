"use strict";
{
  const mainImg = document.querySelector("section img");
  const thumbnails = document.querySelectorAll(".img-container img");
  const leftButton = document.getElementById("left-Button");
  const rightButton = document.getElementById("right-Button");

  let currentIndex = 0;

  function updateDisplay() {
    // メイン画像を切り替える
    mainImg.src = thumbnails[currentIndex].src;

    // サムネイルの透過度合を更新
    thumbnails.forEach((img, index) => {
      if (index === currentIndex) {
        img.classList.remove("not-active");
      } else {
        img.classList.add("not-active");
      }
    });
  }

  rightButton.addEventListener("click", () => {
    currentIndex++;

    if (currentIndex >= thumbnails.length) {
      currentIndex = 0; // ループ
    }

    updateDisplay();
  });

  leftButton.addEventListener("click", () => {
    currentIndex--;

    // 全部で3枚の場合、thumbnails.length = 3 であり、
    // currentIndexがマイナスになったときcurrentIndexを最後のindexに更新する
    if (currentIndex < 0) {
      currentIndex = thumbnails.length - 1;
    }

    updateDisplay();
  });

  thumbnails.forEach((img, index) => {
    img.addEventListener("click", () => {
      currentIndex = index;
      updateDisplay();
    });
  });

  // 初期表示
  updateDisplay();
}
