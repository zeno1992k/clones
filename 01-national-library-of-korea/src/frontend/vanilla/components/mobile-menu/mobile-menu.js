import { menuData } from "/data/menu.js";

export class AppMobileMenu extends HTMLElement {
  connectedCallback() {
    this.init();
    this.bindEvents();
  }

  // 초기 설정
  init() {
    this.dialog = this.querySelector("#mobile-menu");
    this.openButton = this.closest("app-header").querySelector("#mobile-menu-open");
    this.closeButton = this.querySelector("#mobile-menu-close");
    this.list = this.querySelector(".mobile-menu-list");

    this.renderMenu();
    this.buttons = this.list.querySelectorAll(".mobile-main-trigger");
    this.selectMenu(menuData[0], this.buttons[0]);
  }

  // 이벤트 등록
  bindEvents() {
    const { openButton, closeButton, buttons } = this;

    openButton.addEventListener("click", this.openMenu);
    closeButton.addEventListener("click", this.closeMenu);

    buttons.forEach((button, index) => {
      button.addEventListener("click", () => this.selectMenu(menuData[index], button));
    });
  }

  disconnectedCallback() {
    const { openButton, closeButton } = this;

    openButton.removeEventListener("click", this.openMenu);
    closeButton.removeEventListener("click", this.closeMenu);
  }

  openMenu = () => {
    this.dialog.showModal();
  };

  closeMenu = () => {
    this.dialog.close();
  };

  // 왼쪽 주메뉴 생성
  renderMenu() {
    const { list } = this;

    const template = this.querySelector("#mobile-main-template");
    list.replaceChildren();

    menuData.forEach((menu) => {
      const clone = template.content.cloneNode(true);
      clone.querySelector("button").textContent = menu.title;
      list.append(clone);
    });
  }

  // 선택한 메뉴의 오른쪽 목록 갱신
  selectMenu(menu, selectedButton) {
    const list = this.querySelector(".mobile-submenu");
    const template = this.querySelector("#mobile-sub-template");

    this.buttons.forEach((button) => {
      button.setAttribute("aria-pressed", button === selectedButton);
    });

    this.querySelector(".mobile-menu-title").textContent = menu.title;
    list.replaceChildren();

    menu.children.forEach((item) => {
      if (!item.children) {
        list.append(this.createLink(item));
        return;
      }

      const clone = template.content.cloneNode(true);
      const links = clone.querySelector(".mobile-depth3");
      clone.querySelector("h4").textContent = item.title;
      item.children.forEach((child) => links.append(this.createLink(child)));
      list.append(clone);
    });

    this.querySelector(".mobile-menu-content").scrollTop = 0;
  }

  createLink(item) {
    const template = this.querySelector("#mobile-link-template");
    const clone = template.content.cloneNode(true);
    const link = clone.querySelector("a");
    link.textContent = item.title;
    link.href = item.href;
    return clone;
  }
}
