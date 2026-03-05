<template>
  <div class="login">
    <el-form ref="loginRef" :model="loginForm" :rules="loginRules" class="login-form">
      <div class="form-head">
        <p class="tech-badge">MEDICAL SECURE ACCESS</p>
        <h3 class="title">智境医培后台管理系统</h3>
        <p class="sub-title">Smart diagnosis and training management center</p>
      </div>

      <div class="form-body">
        <el-form-item prop="username">
          <el-input
            v-model="loginForm.username"
            type="text"
            size="large"
            auto-complete="off"
            placeholder="账号"
          >
            <template #prefix><svg-icon icon-class="user" class="el-input__icon input-icon" /></template>
          </el-input>
        </el-form-item>

        <el-form-item prop="password">
          <el-input
            v-model="loginForm.password"
            type="password"
            size="large"
            auto-complete="off"
            placeholder="密码"
            @keyup.enter="handleLogin"
          >
            <template #prefix><svg-icon icon-class="password" class="el-input__icon input-icon" /></template>
          </el-input>
        </el-form-item>

        <el-form-item prop="code" v-if="captchaEnabled" class="captcha-item">
          <el-input
            v-model="loginForm.code"
            size="large"
            auto-complete="off"
            placeholder="验证码"
            class="captcha-input"
            @keyup.enter="handleLogin"
          >
            <template #prefix><svg-icon icon-class="validCode" class="el-input__icon input-icon" /></template>
          </el-input>
          <div class="login-code">
            <img :src="codeUrl" @click="getCode" class="login-code-img" />
          </div>
        </el-form-item>

        <div class="action-row">
          <el-checkbox v-model="loginForm.rememberMe" class="remember-check">记住密码</el-checkbox>
          <router-link v-if="register" class="link-type register-link" :to="'/register'">立即注册</router-link>
        </div>

        <el-form-item class="submit-item">
          <el-button
            :loading="loading"
            size="large"
            type="primary"
            @click.prevent="handleLogin"
          >
            <span v-if="!loading">登 录</span>
            <span v-else>登 录 中...</span>
          </el-button>
        </el-form-item>
      </div>
    </el-form>

    <!-- 底部 -->
    <div class="el-login-footer">
      <span>Copyright © 2018-2023 ruoyi.vip All Rights Reserved.</span>
    </div>
  </div>
</template>

<script setup>
import { getCodeImg } from "@/api/login";
import Cookies from "js-cookie";
import { encrypt, decrypt } from "@/utils/jsencrypt";
import useUserStore from '@/store/modules/user'

const userStore = useUserStore()
const route = useRoute();
const router = useRouter();
const { proxy } = getCurrentInstance();

const loginForm = ref({
  username: "admin",
  password: "admin123",
  rememberMe: false,
  code: "",
  uuid: ""
});

const loginRules = {
  username: [{ required: true, trigger: "blur", message: "请输入您的账号" }],
  password: [{ required: true, trigger: "blur", message: "请输入您的密码" }],
  code: [{ required: true, trigger: "change", message: "请输入验证码" }]
};

const codeUrl = ref("");
const loading = ref(false);
// 验证码开关
const captchaEnabled = ref(true);
// 注册开关
const register = ref(false);
const redirect = ref(undefined);

watch(route, (newRoute) => {
    redirect.value = newRoute.query && newRoute.query.redirect;
}, { immediate: true });

function handleLogin() {
  proxy.$refs.loginRef.validate(valid => {
    if (valid) {
      loading.value = true;
      // 勾选了需要记住密码设置在 cookie 中设置记住用户名和密码
      if (loginForm.value.rememberMe) {
        Cookies.set("username", loginForm.value.username, { expires: 30 });
        Cookies.set("password", encrypt(loginForm.value.password), { expires: 30 });
        Cookies.set("rememberMe", loginForm.value.rememberMe, { expires: 30 });
      } else {
        // 否则移除
        Cookies.remove("username");
        Cookies.remove("password");
        Cookies.remove("rememberMe");
      }
      // 调用action的登录方法
      userStore.login(loginForm.value).then(() => {
        const query = route.query;
        const otherQueryParams = Object.keys(query).reduce((acc, cur) => {
          if (cur !== "redirect") {
            acc[cur] = query[cur];
          }
          return acc;
        }, {});
        router.push({ path: redirect.value || "/", query: otherQueryParams });
      }).catch(() => {
        loading.value = false;
        // 重新获取验证码
        if (captchaEnabled.value) {
          getCode();
        }
      });
    }
  });
}

function getCode() {
  getCodeImg().then(res => {
    captchaEnabled.value = res.captchaEnabled === undefined ? true : res.captchaEnabled;
    if (captchaEnabled.value) {
      codeUrl.value = "data:image/gif;base64," + res.img;
      loginForm.value.uuid = res.uuid;
    }
  });
}

function getCookie() {
  const username = Cookies.get("username");
  const password = Cookies.get("password");
  const rememberMe = Cookies.get("rememberMe");
  loginForm.value = {
    username: username === undefined ? loginForm.value.username : username,
    password: password === undefined ? loginForm.value.password : decrypt(password),
    rememberMe: rememberMe === undefined ? false : Boolean(rememberMe)
  };
}

getCode();
getCookie();
</script>

<style lang='scss' scoped>
.login {
  --med-blue-1: #07245d;
  --med-blue-2: #0a3b96;
  --med-blue-3: #1177e8;
  --med-cyan: #4de1ff;
  --med-cold-white: #f4faff;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  height: 100%;
  padding: 24px;
  overflow: hidden;
  background:
    radial-gradient(120% 85% at 50% -8%, rgba(255, 255, 255, 0.86), rgba(255, 255, 255, 0) 60%),
    radial-gradient(90% 75% at 10% 92%, rgba(173, 219, 255, 0.42), transparent 65%),
    radial-gradient(95% 80% at 92% 18%, rgba(161, 223, 255, 0.38), transparent 66%),
    linear-gradient(160deg, #e8f4ff 0%, #d9edff 45%, #c8e4ff 100%);
}

.login::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.95;
  background:
    radial-gradient(circle at 14% 24%, rgba(255, 255, 255, 0.34) 0 8%, transparent 9%),
    radial-gradient(circle at 88% 26%, rgba(255, 255, 255, 0.28) 0 6%, transparent 7%),
    radial-gradient(circle at 78% 74%, rgba(255, 255, 255, 0.2) 0 10%, transparent 11%),
    radial-gradient(circle at 26% 82%, rgba(255, 255, 255, 0.18) 0 12%, transparent 13%);
}

.login::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(to bottom, rgba(255, 255, 255, 0.22), rgba(255, 255, 255, 0) 30%),
    radial-gradient(140% 100% at 50% 112%, rgba(255, 255, 255, 0.62) 0 42%, transparent 43%);
}

.login-form {
  position: relative;
  z-index: 2;
  width: 460px;
  max-width: calc(100vw - 32px);
  padding: 0;
  border-radius: 22px;
  border: 1px solid rgba(148, 225, 255, 0.58);
  background: linear-gradient(160deg, rgba(244, 250, 255, 0.96), rgba(227, 243, 255, 0.92));
  box-shadow:
    0 26px 58px rgba(2, 18, 44, 0.46),
    inset 0 0 0 1px rgba(77, 225, 255, 0.22),
    0 0 36px rgba(77, 225, 255, 0.16);
  overflow: hidden;
  backdrop-filter: blur(10px);
}

.login-form::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 4px;
  background: linear-gradient(90deg, #4de1ff, #0f87ff 55%, #4de1ff);
  box-shadow: 0 0 14px rgba(77, 225, 255, 0.7);
}

.login-form::after {
  content: "";
  position: absolute;
  right: 16px;
  top: 14px;
  width: 72px;
  height: 12px;
  border-top: 2px solid rgba(77, 225, 255, 0.64);
  border-right: 2px solid rgba(77, 225, 255, 0.64);
  border-radius: 2px;
}

.form-head {
  position: relative;
  padding: 30px 34px 20px;
}

.form-head::after {
  content: "";
  position: absolute;
  left: 34px;
  right: 34px;
  bottom: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(17, 119, 232, 0.34), transparent);
}

.tech-badge {
  margin: 0 0 12px;
  color: #0e7dd8;
  font-family: "Bahnschrift", "Segoe UI", sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.8px;
}

.title {
  margin: 0;
  color: #0d2f5f;
  font-family: "Bahnschrift", "DIN Alternate", "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
  font-size: 28px;
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: 1.4px;
  text-shadow: 0 0 12px rgba(77, 225, 255, 0.2);
}

.sub-title {
  margin: 10px 0 0;
  color: #3b6799;
  font-size: 13px;
  letter-spacing: 0.4px;
}

.form-body {
  padding: 24px 34px 28px;
}

.login-form :deep(.el-form-item) {
  margin-bottom: 18px;
}

.login-form :deep(.el-input__wrapper) {
  min-height: 48px;
  border-radius: 11px;
  background: rgba(251, 254, 255, 0.96);
  box-shadow: inset 0 0 0 1px rgba(118, 188, 233, 0.45);
  transition: box-shadow 0.2s ease, transform 0.2s ease;
}

.login-form :deep(.el-input__wrapper.is-focus) {
  box-shadow:
    inset 0 0 0 1px rgba(17, 119, 232, 0.92),
    0 0 0 4px rgba(17, 119, 232, 0.15),
    0 0 14px rgba(77, 225, 255, 0.32);
  transform: translateY(-1px);
}

.login-form :deep(.el-input__inner) {
  font-size: 14px;
  color: #0f3e74;
  letter-spacing: 0.2px;
}

.input-icon {
  width: 15px;
  height: 48px;
  color: #2a71b4;
  filter: drop-shadow(0 0 4px rgba(77, 225, 255, 0.42));
}

.captcha-item :deep(.el-form-item__content) {
  display: flex;
  align-items: center;
  gap: 12px;
}

.captcha-input {
  flex: 1;
}

.login-code {
  width: 124px;
  height: 48px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: flex-end;
}

.login-code img {
  cursor: pointer;
  border-radius: 8px;
  border: 1px solid rgba(77, 225, 255, 0.5);
  box-shadow: 0 0 12px rgba(77, 225, 255, 0.2);
}

.login-code-img {
  width: 112px;
  height: 40px;
}

.action-row {
  margin: 4px 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.remember-check {
  margin: 0;
}

.login-form :deep(.el-checkbox__label) {
  font-size: 13px;
  color: #2d5787;
}

.login-form :deep(.el-checkbox__input.is-checked .el-checkbox__inner) {
  border-color: #1177e8;
  background: #1177e8;
  box-shadow: 0 0 8px rgba(17, 119, 232, 0.38);
}

.register-link {
  color: #0f7bdf;
  font-size: 13px;
  text-decoration: none;
}

.submit-item {
  margin: 0;
}

.submit-item :deep(.el-form-item__content) {
  display: block;
}

.submit-item :deep(.el-button) {
  width: 100%;
  height: 48px;
  border: none;
  border-radius: 11px;
  color: #edf8ff;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 1.4px;
  background: linear-gradient(135deg, var(--med-blue-2), var(--med-blue-3), #35c5ff);
  box-shadow:
    0 14px 28px rgba(7, 56, 124, 0.42),
    0 0 14px rgba(77, 225, 255, 0.3);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.submit-item :deep(.el-button:hover) {
  transform: translateY(-1px);
  box-shadow:
    0 18px 30px rgba(7, 56, 124, 0.45),
    0 0 16px rgba(77, 225, 255, 0.35);
}

.submit-item :deep(.el-button:active) {
  transform: translateY(0);
}

.el-login-footer {
  position: fixed;
  z-index: 2;
  bottom: 10px;
  width: 100%;
  text-align: center;
  color: rgba(64, 102, 146, 0.9);
  font-family: "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
  font-size: 12px;
  letter-spacing: 1px;
  text-shadow: 0 1px 2px rgba(255, 255, 255, 0.4);
}

@media (max-width: 768px) {
  .login {
    padding: 16px;
    align-items: flex-start;
  }

  .login-form {
    margin-top: 46px;
    width: 100%;
    border-radius: 16px;
  }

  .form-head {
    padding: 24px 18px 16px;
  }

  .form-head::after {
    left: 18px;
    right: 18px;
  }

  .title {
    font-size: 23px;
  }

  .sub-title {
    font-size: 12px;
  }

  .form-body {
    padding: 20px 18px 20px;
  }

  .login-code {
    width: 106px;
  }

  .login-code-img {
    width: 98px;
    height: 38px;
  }

  .el-login-footer {
    bottom: 6px;
    font-size: 11px;
    letter-spacing: 0.5px;
  }
}
</style>
