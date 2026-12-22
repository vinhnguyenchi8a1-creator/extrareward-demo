(() => {
  "use strict";

  const form = document.getElementById("redeemForm");
  const codeInput = document.getElementById("redeemCode");
  const clearButton = document.getElementById("clearButton");
  const redeemButton = document.getElementById("redeemButton");
  const toast = document.getElementById("toast");
  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 3200);
  }

  clearButton.addEventListener("click", () => {
    codeInput.value = "";
    codeInput.focus();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const code = codeInput.value.trim();

    if (!code) {
      showToast("Vui lòng nhập mã trước khi tiếp tục.");
      codeInput.focus();
      return;
    }

    if (code.length < 8) {
      showToast("Mã có vẻ quá ngắn. Hãy kiểm tra lại nội dung.");
      codeInput.focus();
      return;
    }

    // Không gửi mã đi đâu cả: đây chỉ là giao diện mô phỏng phía trình duyệt.
    redeemButton.disabled = true;
    redeemButton.textContent = "Đang kiểm tra…";

    window.setTimeout(() => {
      redeemButton.disabled = false;
      redeemButton.innerHTML = 'Đổi mã <span aria-hidden="true">→</span>';
      showToast("Đây là bản demo: chưa kết nối máy chủ đổi mã ExtraReward.");
    }, 650);
  });

  document.getElementById("notificationButton").addEventListener("click", () => {
    showToast("Chức năng thông báo đang ở chế độ minh họa.");
  });

  document.getElementById("accountButton").addEventListener("click", () => {
    showToast("Khu vực tài khoản cần được kết nối với hệ thống đăng nhập.");
  });

  document.getElementById("topLink").addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();