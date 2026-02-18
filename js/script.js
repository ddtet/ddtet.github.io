document.addEventListener("DOMContentLoaded", function () {
  const navToggle = document.querySelector(".nav-toggle");
  const navContainer = document.querySelector(".nav-container");
  const body = document.body;

  if (navToggle && navContainer) {
    navToggle.addEventListener("click", function () {
      navContainer.classList.toggle("is-open");
      body.classList.toggle("nav-open");
    });
  }

  const toggleBtn = document.getElementById("theme-toggle");
  // 1. 檢查 LocalStorage 或 系統偏好
  const currentTheme = localStorage.getItem("theme");
  const systemPrefersDark = window.matchMedia(
    "(prefers-color-scheme: dark)"
  ).matches;

  if (currentTheme === "dark") {
    body.classList.add("dark-mode");
  } else if (!currentTheme && systemPrefersDark) {
    body.classList.add("dark-mode");
  }

  // 2. 切換按鈕事件監聽
  if (toggleBtn) {
    // 初始化按鈕圖示 (可選：根據狀態改變圖示)
    updateIcon(body.classList.contains("dark-mode"));

    toggleBtn.addEventListener("click", () => {
      body.classList.toggle("dark-mode");

      const isDark = body.classList.contains("dark-mode");
      localStorage.setItem("theme", isDark ? "dark" : "light");

      updateIcon(isDark);
    });
  }

  function updateIcon(isDark) {
    if (!toggleBtn) return;

    const sunIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
    const moonIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;

    // 如果是深色模式，顯示太陽 (代表切換到淺色)；否則顯示月亮
    toggleBtn.innerHTML = isDark ? sunIcon : moonIcon;
    toggleBtn.setAttribute(
      "aria-label",
      isDark ? "Switch to Light Mode" : "Switch to Dark Mode"
    );
  }
});
