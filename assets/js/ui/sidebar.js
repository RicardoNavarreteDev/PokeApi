export function initSidebar() {
  const menuButton = document.getElementById("menu");
  const sidebar = document.getElementById("sidebar");
  const closeButton = document.querySelector(".sidebar__close");

  menuButton.addEventListener("click", function () {
    sidebar.classList.remove("hidden");
  });

  closeButton.addEventListener("click", function () {
    sidebar.classList.add("hidden");
  });
}
