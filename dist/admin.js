const publicPage = document.getElementById("invitation-page"),
  adminPage = document.getElementById("admin-view"),
  adminDialog = document.getElementById("admin-dialog"),
  passwordInput = document.getElementById("admin-password"),
  loginError = document.getElementById("login-error"),
  pad = document.getElementById("number-pad"),
  submitAdmin = document.getElementById("submit-admin"),
  deleteDigit = document.getElementById("delete-digit");
const lockKey = "graduation-admin-lock-v1";
let attempts = 0,
  lockUntil = 0,
  timer = null;
try {
  const saved = JSON.parse(localStorage.getItem(lockKey) || "{}");
  attempts = Number(saved.attempts) || 0;
  lockUntil = Number(saved.until) || 0;
} catch (e) {}
function saveLock() {
  try {
    localStorage.setItem(
      lockKey,
      JSON.stringify({ attempts, until: lockUntil }),
    );
  } catch (e) {}
}
function shufflePad() {
  const digits = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
  for (let i = digits.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [digits[i], digits[j]] = [digits[j], digits[i]];
  }
  pad.replaceChildren(
    ...digits.map((d) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "number-key";
      b.textContent = d;
      b.disabled = Date.now() < lockUntil;
      b.addEventListener("click", () => {
        if (Date.now() < lockUntil) return;
        if (passwordInput.value.length < 4) passwordInput.value += d;
        loginError.hidden = true;
        shufflePad();
        if (passwordInput.value.length === 4)
          document.getElementById("login-form").requestSubmit();
      });
      return b;
    }),
  );
}
function updateLock() {
  const seconds = Math.ceil((lockUntil - Date.now()) / 1000);
  if (seconds > 0) {
    loginError.textContent =
      "Nhập sai 5 lần. Vui lòng thử lại sau " +
      seconds +
      " giây.";
    loginError.hidden = false;
    submitAdmin.disabled = true;
    deleteDigit.disabled = true;
    pad.querySelectorAll("button").forEach((b) => (b.disabled = true));
    return;
  }
  if (lockUntil) {
    lockUntil = 0;
    attempts = 0;
    saveLock();
  }
  submitAdmin.disabled = false;
  deleteDigit.disabled = false;
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
  if (adminDialog.open) {
    loginError.hidden = true;
    shufflePad();
  }
}
document.getElementById("open-admin").addEventListener("click", () => {
  passwordInput.value = "";
  loginError.hidden = true;
  shufflePad();
  adminDialog.showModal();
  updateLock();
  if (lockUntil > Date.now() && !timer) timer = setInterval(updateLock, 250);
});
document
  .getElementById("close-admin")
  .addEventListener("click", () => adminDialog.close());
deleteDigit.addEventListener("click", () => {
  passwordInput.value = passwordInput.value.slice(0, -1);
  loginError.hidden = true;
  shufflePad();
});
document.getElementById("login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  if (Date.now() < lockUntil) {
    updateLock();
    return;
  }
  if (passwordInput.value === "0208") {
    attempts = 0;
    lockUntil = 0;
    saveLock();
    adminDialog.close();
    passwordInput.value = "";
    publicPage.hidden = true;
    adminPage.hidden = false;
    window.scrollTo(0, 0);
  } else {
    attempts++;
    passwordInput.value = "";
    if (attempts >= 5) {
      lockUntil = Date.now() + 30000;
      saveLock();
      updateLock();
      if (!timer) timer = setInterval(updateLock, 250);
    } else {
      saveLock();
      loginError.textContent =
        "Mật khẩu chưa đúng. Còn " +
        (5 - attempts) +
        " lần thử.";
      loginError.hidden = false;
      shufflePad();
    }
  }
});
document.getElementById("back-home").addEventListener("click", () => {
  adminPage.hidden = true;
  publicPage.hidden = false;
  window.scrollTo(0, 0);
});
