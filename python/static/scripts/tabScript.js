document.addEventListener("DOMContentLoaded", () => {
  // TAB AND MENU SCRIPT
  const menus = document.querySelectorAll(".menus");
  const tabs = document.querySelectorAll(".dataTab");

  if (menus.length > 0) {
    menus[0].classList.add("selectedIcon");
  }

  menus.forEach((menu) => {
    menu.addEventListener("click", () => {
      menus.forEach((t) => t.classList.remove("selectedIcon"));

      menu.classList.add("selectedIcon");
    });
  });

  if (tabs.length > 0) {
    tabs[0].classList.add("selected");
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("selected"));

      tab.classList.add("selected");
    });
  });
});
