import { initCommon } from "/js/common.js";
import { AppHeader } from "/components/header/header.js";
import { AppNavigation } from "/components/navigation/navigation.js";
import { AppMobileMenu } from "/components/mobile-menu/mobile-menu.js";
import { AppCarousel } from "/components/carousel/carousel.js";
// 공통 기능 초기화
initCommon();

// 컴포넌트 등록
customElements.define("app-header", AppHeader);
customElements.define("app-navigation", AppNavigation);
customElements.define("app-mobile-menu", AppMobileMenu);
customElements.define("app-carousel", AppCarousel);

