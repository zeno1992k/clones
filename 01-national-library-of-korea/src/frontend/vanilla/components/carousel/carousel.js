import { carouselData } from "/data/carousel.js";

export class AppCarousel extends HTMLElement{
  currentIndex = 1;
  isMoving = false;

  // 자동재생
  timerId = null;
  interval = 3000;
  resumeOnLeave = false;
  motion = window.matchMedia("(prefers-reduced-motion: reduce)");  
  touchStart = null;
  resumeOnTouchEnd = false;  

  connectedCallback(){
    this.init();
    this.bindEvents();
    if (this.motion.matches) this.stopAutoPlay();
    else this.startAutoPlay();
  }

  init(){
    this.cacheElements();
    this.initSlides();
    this.initPagination();

    // 첫 번째 원본 슬라이드로 이동
    if (this.slides.length > 1) this.jumpToSlide();
  }

  // HTML에 미리 작성한 요소 저장
  cacheElements() {
    this.track = this.querySelector(".carousel-track");
    this.template = this.querySelector("#carousel-slide-template");

    this.prevButton = this.querySelector(".carousel-prev");
    this.nextButton = this.querySelector(".carousel-next");    

    // 페이지네이션
    this.indicators = this.querySelector(".carousel-indicators");
    this.current = this.querySelector(".carousel-current");
    this.total = this.querySelector(".carousel-total");

    this.toggleButton = this.querySelector(".carousel-toggle");
    this.toggleIcon = this.toggleButton.querySelector(".svg-icon");

    this.stage = this.querySelector(".carousel-stage");
    this.counter = this.querySelector(".carousel-counter");
  }

  // 슬라이드 초기화
  initSlides() {
    const { track } = this;
    if(!track.children.length) this.renderSlides();

    // 원본 슬라이드 저장
    this.slides = track.querySelectorAll(".carousel-slide:not(.is-clone)");

    // 무한 루프용 복제본 생성
    if (!track.querySelector(".is-clone")) this.createClones();
  }

  // 페이지네이션 초기화
  initPagination() {
    const { indicators, slides, total } = this;

    total.textContent = slides.length;

    // 인디케이터 생성
    if (!indicators.children.length) this.renderIndicators();

    this.indicatorButtons = indicators.querySelectorAll("button");
    if (slides.length === 1) this.updatePagination();
  }

  renderSlides() {
    const { track, template } = this;
    carouselData.forEach(({href, alt, pc, mobile},index) => {
      const clone = template.content.cloneNode(true);

      const link = clone.querySelector("a");
      const source = clone.querySelector("source");
      const img = clone.querySelector("img");

      // 링크
      link.href = href;
      // 모바일 이미지
      source.srcset = mobile.src;
      source.width = mobile.width;
      source.height = mobile.height;

      // pc 이미지
      img.src = pc.src;
      img.width = pc.width;
      img.height = pc.height;
      img.alt = alt;

      if (index === 0) img.fetchPriority = "high";

      track.appendChild(clone)
      
    });
  }

  createClones() {
    const { track, slides } = this;
    if(slides.length < 2) return;

    const firstClone = slides[0].cloneNode(true); 
    const lastClone = slides[slides.length - 1].cloneNode(true);

    firstClone.classList.add("is-clone");
    lastClone.classList.add("is-clone");

    firstClone.inert = true;
    lastClone.inert = true;

    track.prepend(lastClone);
    track.append(firstClone);
  }

  // 인디케이터 생성
  renderIndicators() {
    const { slides, indicators } = this;

    slides.forEach((slide, index) => {
      const button = document.createElement("button");

      button.type = "button";
      button.className = "carousel-indicator";
      button.dataset.index = index + 1;
      button.setAttribute("aria-label", `${index + 1}번 슬라이드로 이동`);

      indicators.append(button);
    });
  }

  bindEvents() {
    const { prevButton, nextButton } = this;
    prevButton.addEventListener("click",this.handlePrev);
    nextButton.addEventListener("click",this.handleNext);
    this.track.addEventListener("transitionend", this.handleTransitionEnd);  
    this.indicators.addEventListener("click", this.handleIndicator);      
    this.toggleButton.addEventListener("click", this.handleToggle);    

    this.stage.addEventListener("mouseenter", this.handleMouseEnter);
    this.stage.addEventListener("mouseleave", this.handleMouseLeave);
    // 키보드 포커스 진입
    this.addEventListener("focusin", this.handleFocus);
    // 모바일 터치
    this.track.addEventListener("touchstart", this.handleTouchStart);
    this.track.addEventListener("touchend", this.handleTouchEnd);    
    this.track.addEventListener("touchcancel", this.handleTouchCancel);    

    // 모션 감소 설정 변경 감지
    this.motion.addEventListener("change", this.handleMotionChange);
  }

  moveSlide() {
    const { track, slides, currentIndex, } = this;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    slides.forEach((slide, index) => {
      slide.inert = index !== currentIndex - 1;
    });
    this.updatePagination();    

    if (this.motion.matches && this.isMoving) this.finishMove();
  }

  // 페이지네이션 상태 갱신
  updatePagination() {
    const { slides, currentIndex, current, indicatorButtons } = this;

    let page = currentIndex;

    if (currentIndex === 0) page = slides.length;
    if (currentIndex === slides.length + 1) page = 1;

    current.textContent = page;

    indicatorButtons.forEach((button, index) => {
      const isActive = index + 1 === page;

      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-current", isActive);
    });
  }

  // 애니메이션 없이 순간 이동
  jumpToSlide() {
    const { track } = this;

    track.style.transition = "none";
    this.moveSlide();
    void track.offsetWidth;
    track.style.transition = "";
  }

  // 이전 버튼
  handlePrev = () => {
    if (this.isMoving || this.slides.length < 2) return;

    this.isMoving = true;
    this.currentIndex--;
    this.moveSlide();
  };

  // 다음 버튼
  handleNext = () => {
    if (this.isMoving || this.slides.length < 2) return;

    this.isMoving = true;
    this.currentIndex++;
    this.moveSlide();
  };

  // 인디케이터 클릭
  handleIndicator = (event) => {
    const button = event.target.closest(".carousel-indicator");

    if (!button || this.isMoving) return;

    const index = Number(button.dataset.index);

    if (index === this.currentIndex) return;

    this.isMoving = true;
    this.currentIndex = index;
    this.moveSlide();
  };

  // 슬라이드 애니메이션 종료
  handleTransitionEnd = (event) => {
    const { track } = this;

    if (event.target !== track || event.propertyName !== "transform") return;

    this.finishMove();
  };

  // 슬라이드 이동 완료 처리
  finishMove() {
    const { slides, currentIndex } = this;

    this.isMoving = false;

    if (currentIndex === 0)
      { this.currentIndex = slides.length; }
    else if (currentIndex === slides.length + 1)
      { this.currentIndex = 1; }
    else
      { return; }

    this.jumpToSlide();
  }

  startAutoPlay() {
    if (this.timerId !== null || this.slides.length < 2) return;
    this.timerId = setInterval(this.handleNext, this.interval);

    this.toggleIcon.className = "svg-icon ico-swiper-stop";
    this.toggleButton.setAttribute("aria-label", "자동 재생 일시정지");
    this.counter.setAttribute("aria-live", "off");
  }

  stopAutoPlay() {
    clearInterval(this.timerId);
    this.timerId = null;

    this.toggleIcon.className = "svg-icon ico-swiper-play";
    this.toggleButton.setAttribute("aria-label", "자동 재생 시작");
    this.counter.setAttribute("aria-live", "polite");
  }

  // 자동 재생 전환
  handleToggle = () => {
    if (this.timerId !== null) this.stopAutoPlay();
    else this.startAutoPlay();
  };

  // 마우스 진입
  handleMouseEnter = () => {
    this.resumeOnLeave = this.timerId !== null;
    this.stopAutoPlay();
  };

  // 마우스 이탈
  handleMouseLeave = () => {
    if (this.resumeOnLeave) this.startAutoPlay();
    this.resumeOnLeave = false;    
  };

  // 키보드 포커스 진입 시 자동 재생 정지
  handleFocus = (event) => {
    if (!event.target.matches(":focus-visible")) return;

    this.resumeOnLeave = false;
    this.stopAutoPlay();
  };

  // 터치 시작 좌표 저장
  handleTouchStart = (event) => {
    if (event.touches.length !== 1)
      { this.touchStart = null; return; }

    const { clientX, clientY } = event.touches[0];

    this.touchStart = { clientX, clientY };

    // 자동 재생 상태 저장 및 정지
    this.resumeOnTouchEnd = this.timerId !== null;
    this.stopAutoPlay();
  };

  // 터치 종료 및 스와이프 방향 판단
  handleTouchEnd = (event) => {
    const { touchStart } = this;

    this.finishTouch(event);

    if (!touchStart) return;

    const { clientX, clientY } = event.changedTouches[0];

    const diffX = clientX - touchStart.clientX;
    const diffY = clientY - touchStart.clientY;

    if (Math.abs(diffX) < 50) return;
    if (Math.abs(diffX) <= Math.abs(diffY)) return;

    if (diffX < 0) this.handleNext();
    else this.handlePrev();
  };

  // 터치 취소
  handleTouchCancel = (event) => {
    this.finishTouch(event);
  };

  // 터치 상태 초기화 및 자동 재생 복구
  finishTouch(event) {
    this.touchStart = null;

    if (event.touches.length > 0) return;

    if (this.resumeOnTouchEnd) this.startAutoPlay();

    this.resumeOnTouchEnd = false;
  }

  // 모션 감소 설정 변경
  handleMotionChange = () => {
    if (!this.motion.matches) return;

    this.resumeOnLeave = false;
    this.resumeOnTouchEnd = false;

    this.stopAutoPlay();

    if (this.isMoving) this.finishMove();
};
}
