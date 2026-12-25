export class AppHeader extends HTMLElement {
  connectedCallback() {
    this.init();
    this.bindEvents();
  }

  // 초기 설정
  init() {
    this.mobile = window.matchMedia("(max-width: 63rem)");
    this.dialog = this.querySelector("#mobile-menu");
  }

  // 이벤트 등록
  bindEvents() {
    this.mobile.addEventListener("change", this.closeHiddenMenu);
  }

  disconnectedCallback() {
    this.mobile.removeEventListener("change", this.closeHiddenMenu);
  }

  // 화면 너비가 바뀌면 숨겨진 쪽 메뉴를 닫기
  closeHiddenMenu = () => {
    const { mobile, dialog } = this;

    if (mobile.matches) {
      const menu = this.querySelector('details[name="main-menu"][open]');
      if (menu) menu.open = false;
    } else {
      dialog.close();
    }
  };
}
