const loginForm = document.querySelector("#login-form");
const registerForm = document.querySelector("#register-form");
const message = document.querySelector("#message");
const passwordInput = document.querySelector("#password");
const togglePasswordButton = document.querySelector("#toggle-password");
const forgotPasswordButton = document.querySelector("#forgot-password");

function setMessage(text, isSuccess = false) {
  if (!message) return;
  message.textContent = text;
  message.classList.toggle("success", isSuccess);
}

function isValidEmail(emailInput) {
  return emailInput && emailInput.checkValidity();
}

// パスワードの表示・非表示
if (passwordInput && togglePasswordButton) {
  togglePasswordButton.addEventListener("click", () => {
    const shouldShow = passwordInput.type === "password";

    passwordInput.type = shouldShow ? "text" : "password";
    togglePasswordButton.textContent = shouldShow ? "隠す" : "表示";
    togglePasswordButton.setAttribute(
      "aria-label",
      shouldShow ? "パスワードを隠す" : "パスワードを表示"
    );
  });
}

// ログイン画面
if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const emailInput = document.querySelector("#email");
    const password = passwordInput.value;

    if (!isValidEmail(emailInput)) {
      setMessage("メールアドレスの形を確認してね。");
      emailInput.focus();
      return;
    }

    if (!password) {
      setMessage("パスワードを入力してね。");
      passwordInput.focus();
      return;
    }

    // 次のステップで、ここにFirebaseのログイン処理をつなぐ。
    // ログイン成功後は calendar.html へ移動する。
    setMessage(
      "入力チェックOK！次にFirebaseとつなぐと、実際にログインできるようになるよ。",
      true
    );
  });
}

// 会員登録画面
if (registerForm) {
  registerForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameInput = document.querySelector("#name");
    const emailInput = document.querySelector("#email");
    const confirmPasswordInput = document.querySelector("#confirm-password");

    const name = nameInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    if (!name) {
      setMessage("名前を入力してね。");
      nameInput.focus();
      return;
    }

    if (!isValidEmail(emailInput)) {
      setMessage("メールアドレスの形を確認してね。");
      emailInput.focus();
      return;
    }

    if (password.length < 8) {
      setMessage("パスワードは8文字以上にしてね。");
      passwordInput.focus();
      return;
    }

    if (password !== confirmPassword) {
      setMessage("確認用パスワードが一致してないよ。");
      confirmPasswordInput.focus();
      return;
    }

    // 次のステップで、ここにFirebaseの会員登録処理をつなぐ。
    // 登録成功後は calendar.html へ移動する。
    setMessage(
      "入力チェックOK！次にFirebaseとつなぐと、実際に会員登録できるようになるよ。",
      true
    );
  });
}

// パスワード再設定
if (forgotPasswordButton) {
  forgotPasswordButton.addEventListener("click", () => {
    setMessage(
      "パスワード再設定も、Firebaseとつないだら使えるようにするよ。",
      true
    );
  });
}