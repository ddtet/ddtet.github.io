document.addEventListener("DOMContentLoaded", function () {
  // 選取所有 PrismJS 產生的程式碼區塊
  const codeBlocks = document.querySelectorAll('pre[class*="language-"]');

  codeBlocks.forEach((block) => {
    // 1. 建立外層容器 (用於定位按鈕)
    const wrapper = document.createElement("div");
    wrapper.className = "code-container";

    // 將 pre 區塊移動到 wrapper 內
    block.parentNode.insertBefore(wrapper, block);
    wrapper.appendChild(block);

    // 2. 建立複製按鈕
    const button = document.createElement("button");
    button.className = "copy-btn";
    button.innerText = "Copy";

    // 3. 實作複製功能
    button.addEventListener("click", async () => {
      // 取得 code 標籤內的純文字
      const code = block.querySelector("code")?.innerText || block.innerText;
      try {
        await navigator.clipboard.writeText(code);
        button.innerText = "Copied!";
        setTimeout(() => (button.innerText = "Copy"), 2000);
      } catch (err) {
        console.error("Failed to copy!", err);
        button.innerText = "Error";
      }
    });

    wrapper.appendChild(button);
  });
});
