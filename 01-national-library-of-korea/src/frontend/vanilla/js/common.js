// 사이트 공통 이벤트 등록
export function initCommon() {
  document.addEventListener("click", handlePendingClick);
}

// 미구현 페이지 안내
function handlePendingClick(event) {
  const link = event.target.closest('a[href="#"]');

  if (!link) return;

  event.preventDefault();
  alert("현재 준비 중인 페이지입니다.");
}
