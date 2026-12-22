export function initHeader() {
  const gnb = document.querySelector(".gnb-menu");
  if (!gnb) return;

  // 같은 name 그룹에서는 한 번에 하나만 열립니다.
  function getOpenMenu() {
    return gnb.querySelector('details[name="main-menu"][open]');
  }

  function closeIfOutside(event) {
    if (gnb.contains(event.target)) return;

    const menu = getOpenMenu();
    if (menu) menu.open = false;
  }

  document.addEventListener("click", closeIfOutside);
  document.addEventListener("focusin", closeIfOutside);

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;

    const menu = getOpenMenu();
    if (!menu) return;

    menu.open = false;
    menu.querySelector("summary").focus();
  });
}
