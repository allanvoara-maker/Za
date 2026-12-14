<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'
import { usePortalI18n } from '../composables/usePortalI18n'
import LanguageSwitcher from '../components/ui/LanguageSwitcher.vue'

const { login, currentUser } = useAuth()
const { t } = usePortalI18n()
const route = useRoute()
const router = useRouter()

const email = ref('')
const password = ref('')
const isLoading = ref(false)
const errorMsg = ref('')
const infoMsg = ref('')
const showPassword = ref(false)

onMounted(() => {
  if (route.query.reason === 'timeout') {
    infoMsg.value = t('login.infoTimeout')
  } else if (route.query.reason === 'session_expired') {
    infoMsg.value = t('login.infoExpired')
  }
})

const handleLogin = async () => {
  errorMsg.value = ''
  if (!email.value || !password.value) {
    errorMsg.value = t('login.errMissing')
    return
  }
  isLoading.value = true
  try {
    const success = await login(email.value, password.value)
    isLoading.value = false
    if (!success) {
      errorMsg.value = t('login.errInvalid')
    } else {
      if (currentUser.value && currentUser.value.role === 'admin') {
        router.push({ name: 'admin' })
      } else {
        router.push({ name: 'welcome' })
      }
    }
  } catch (err: any) {
    isLoading.value = false
    if (err.message === 'NETWORK_ERROR') {
      errorMsg.value = t('login.errNetwork')
    } else {
      errorMsg.value = t('login.errGeneric')
    }
  }
}
</script>

<template>
  <main class="login-page">
    <!-- Animated background blobs -->
    <div class="bg-blob blob-1"></div>
    <div class="bg-blob blob-2"></div>
    <div class="bg-blob blob-3"></div>

    <div class="login-lang-float">
      <LanguageSwitcher compact />
    </div>

    <div class="login-wrapper fade-in">
      <!-- ─── LEFT PANEL ─── -->
      <div class="left-panel">
        <div class="left-content">
          <div class="left-headline">
            <h1>{{ t('login.portalTitle1') }}<br /><span class="accent">{{ t('login.portalTitle2') }}</span></h1>
            <p class="left-sub">
              {{ t('login.leftSub') }}
            </p>
          </div>

          <div class="orange-bar"></div>

          <!-- Spinning orbit animation -->
          <div class="orbit-anim">
            <!-- Core shield icon -->
            <div class="orbit-core">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
            </div>
            <!-- Ring 1 -->
            <div class="ring ring-1">
              <div class="ring-dot dot-blue"></div>
            </div>
            <!-- Ring 2 -->
            <div class="ring ring-2">
              <div class="ring-dot dot-orange"></div>
            </div>
            <!-- Ring 3 -->
            <div class="ring ring-3">
              <div class="ring-dot dot-light"></div>
            </div>
          </div>
        </div>

        <!-- Security note pinned to bottom -->
        <p class="left-note">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            style="width: 14px; height: 14px; flex-shrink: 0"
          >
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
          </svg>
          {{ t('login.secureNote') }}
        </p>
      </div>

      <!-- ─── RIGHT PANEL ─── -->
      <div class="right-panel">
        <div class="form-card">
          <!-- Header -->
          <div class="form-header">
            <div class="form-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <div>
              <h2>{{ t('login.heading') }}</h2>
              <p class="form-subtitle">{{ t('login.subtitle') }}</p>
            </div>
          </div>

          <!-- Session info message -->
          <div v-if="infoMsg" class="info-msg">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              style="width: 16px; height: 16px; flex-shrink: 0"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="16" x2="12" y2="12"></line>
              <line x1="12" y1="8" x2="12.01" y2="8"></line>
            </svg>
            <span>{{ infoMsg }}</span>
          </div>

          <!-- Error message -->
          <div v-if="errorMsg" class="error-msg">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              style="width: 16px; height: 16px; flex-shrink: 0"
            >
              <path
                d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
              ></path>
              <line x1="12" y1="9" x2="12" y2="13"></line>
              <line x1="12" y1="17" x2="12.01" y2="17"></line>
            </svg>
            <span>{{ errorMsg }}</span>
          </div>

          <!-- Form -->
          <form @submit.prevent="handleLogin" class="login-form">
            <div class="form-group">
              <label for="email">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  style="width: 14px; height: 14px"
                >
                  <path
                    d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                  ></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                {{ t('login.emailLabel') }}
              </label>
              <input
                type="email"
                id="email"
                v-model="email"
                required
                autocomplete="off"
                :placeholder="t('login.emailPlaceholder')"
              />
            </div>

            <div class="form-group">
              <label for="password">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  style="width: 14px; height: 14px"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
                {{ t('login.passwordLabel') }}
              </label>
              <div class="password-wrapper">
                <input
                  :type="showPassword ? 'text' : 'password'"
                  id="password"
                  v-model="password"
                  required
                  autocomplete="new-password"
                  :placeholder="t('login.passwordPlaceholder')"
                />
                <button
                  type="button"
                  class="toggle-pass"
                  @click="showPassword = !showPassword"
                  tabindex="-1"
                >
                  <svg
                    v-if="!showPassword"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                  <svg
                    v-else
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path
                      d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"
                    ></path>
                    <line x1="1" y1="1" x2="23" y2="23"></line>
                  </svg>
                </button>
              </div>
            </div>

            <button type="submit" class="btn-login" :disabled="isLoading">
              <span v-if="!isLoading" style="display: inline-flex; align-items: center; gap: 8px">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  style="width: 18px; height: 18px"
                >
                  <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
                  <polyline points="10 17 15 12 10 7"></polyline>
                  <line x1="15" y1="12" x2="3" y2="12"></line>
                </svg>
                {{ t('login.submit') }}
              </span>
              <span v-else class="loader"></span>
            </button>
          </form>

          <!-- Footer links -->
          <div class="form-footer">
            <router-link to="/" class="back-link">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                style="width: 14px; height: 14px"
              >
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
              {{ t('login.backPublic') }}
            </router-link>
            <p class="register-link">
              {{ t('login.noAccount') }} <router-link to="/register">{{ t('login.createAccount') }}</router-link>
            </p>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped>
/* ─── PAGE LAYOUT ─────────────────────────────────── */
.login-page {
  min-height: 100vh;
  width: 100vw;
  display: flex;
  align-items: stretch;
  background: #050f1e;
  position: relative;
  overflow: hidden;
}

.login-lang-float {
  position: absolute;
  top: 20px;
  right: 24px;
  z-index: 60;
}

/* Animated background blobs */
.bg-blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.18;
  animation: blobFloat 8s ease-in-out infinite;
  pointer-events: none;
}
.blob-1 {
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, #0088cc, transparent);
  top: -150px;
  left: -150px;
  animation-delay: 0s;
}
.blob-2 {
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, #0a3a6a, transparent);
  bottom: -100px;
  right: 30%;
  animation-delay: 3s;
}
.blob-3 {
  width: 350px;
  height: 350px;
  background: radial-gradient(circle, #f26122, transparent);
  top: 40%;
  right: -80px;
  animation-delay: 5s;
}
@keyframes blobFloat {
  0%,
  100% {
    transform: translateY(0px) scale(1);
  }
  50% {
    transform: translateY(-30px) scale(1.05);
  }
}

/* ─── WRAPPER ─────────────────────────────────────── */
.login-wrapper {
  display: flex;
  width: 100%;
  min-height: 100vh;
  position: relative;
  z-index: 1;
}

/* ─── LEFT PANEL ──────────────────────────────────── */
.left-panel {
  flex: 0.95;
  background: linear-gradient(160deg, #0a3a6a 0%, #051d38 60%, #020e1e 100%);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  padding: 60px 58px 40px 75px;
  position: relative;
  overflow: hidden;
}

.left-panel::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url('http://www.omapi.mg/assets/fond.jpg');
  background-size: cover;
  background-position: center;
  opacity: 0.08;
}

.left-content {
  position: relative;
  z-index: 1;
  width: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.brand-badge {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: rgba(0, 136, 204, 0.15);
  border: 1px solid rgba(0, 136, 204, 0.3);
  border-radius: 50px;
  padding: 8px 18px 8px 10px;
  color: #7dd3fc;
  font-size: 0.85rem;
  font-weight: 600;
  margin-bottom: 36px;
  backdrop-filter: blur(10px);
}

.brand-icon {
  width: 30px;
  height: 30px;
  background: linear-gradient(135deg, #0088cc, #0a3a6a);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.brand-icon svg {
  width: 16px;
  height: 16px;
  color: white;
}

.left-headline h1 {
  font-size: 5rem;
  font-weight: 900;
  color: white;
  line-height: 1;
  margin-bottom: 18px;
  letter-spacing: -2px;
}

.left-headline h1 .accent {
  color: #38bdf8;
}

.left-sub {
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.6);
  line-height: 1.7;
  max-width: 340px;
}

.orange-bar {
  width: 56px;
  height: 3px;
  background: #f26122;
  border-radius: 2px;
  margin: 28px 0 36px 0;
}

/* ── Orbit animation ── */
.orbit-anim {
  position: relative;
  width: 180px;
  height: 180px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 10px;
}

.orbit-core {
  position: absolute;
  width: 52px;
  height: 52px;
  background: linear-gradient(135deg, #0a3a6a, #0088cc);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
  box-shadow: 0 0 20px rgba(0, 136, 204, 0.4);
}

.orbit-core svg {
  width: 24px;
  height: 24px;
  color: white;
}

.ring {
  position: absolute;
  border-radius: 50%;
  border: 1.5px solid transparent;
  display: flex;
  align-items: flex-start;
  justify-content: center;
}

.ring-1 {
  width: 90px;
  height: 90px;
  border-color: rgba(0, 136, 204, 0.4);
  animation: orbit 3s linear infinite;
}

.ring-2 {
  width: 130px;
  height: 130px;
  border-color: rgba(242, 97, 34, 0.3);
  animation: orbit 5s linear infinite reverse;
}

.ring-3 {
  width: 172px;
  height: 172px;
  border-color: rgba(255, 255, 255, 0.1);
  animation: orbit 8s linear infinite;
}

@keyframes orbit {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.ring-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  margin-top: -5px;
}

.dot-blue {
  background: #0088cc;
  box-shadow: 0 0 10px rgba(0, 136, 204, 0.8);
}

.dot-orange {
  background: #f26122;
  box-shadow: 0 0 10px rgba(242, 97, 34, 0.8);
}

.dot-light {
  background: rgba(255, 255, 255, 0.6);
  box-shadow: 0 0 8px rgba(255, 255, 255, 0.4);
}

/* Security note pinned to bottom */
.left-note {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.78rem;
  color: rgba(255, 255, 255, 0.3);
  border-top: 1px solid rgba(255, 255, 255, 0.07);
  padding-top: 20px;
  margin-top: auto;
  width: 100%;
}

/* ─── RIGHT PANEL ─────────────────────────────────── */
.right-panel {
  flex: 0.9;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 50px;
  background: #f8faff;
}

.form-card {
  width: 100%;
  max-width: 420px;
}

/* ─── FORM HEADER ─────────────────────────────────── */
.form-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 32px;
}

.form-icon {
  width: 52px;
  height: 52px;
  background: linear-gradient(135deg, #0a3a6a, #0088cc);
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 8px 20px rgba(10, 58, 106, 0.25);
}

.form-icon svg {
  width: 24px;
  height: 24px;
  color: white;
}

.form-header h2 {
  font-size: 1.8rem;
  font-weight: 800;
  color: #0a3a6a;
  margin: 0;
  line-height: 1.2;
}

.form-subtitle {
  font-size: 0.88rem;
  color: #64748b;
  margin-top: 3px;
}

/* ─── MESSAGES ────────────────────────────────────── */
.error-msg,
.info-msg {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 16px;
  border-radius: 10px;
  font-size: 0.87rem;
  line-height: 1.5;
  margin-bottom: 20px;
}

.error-msg {
  background: #fff1f2;
  border: 1px solid #fecdd3;
  color: #dc2626;
}

.info-msg {
  background: #f0f9ff;
  border: 1px solid #bae6fd;
  color: #0284c7;
}

/* ─── FORM ────────────────────────────────────────── */
.login-form {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
  color: #334155;
  margin-bottom: 8px;
  font-size: 0.88rem;
  letter-spacing: 0.3px;
}

.form-group input {
  width: 100%;
  padding: 14px 16px;
  border: 1.5px solid #e2e8f0;
  border-radius: 10px;
  font-size: 0.95rem;
  font-family: 'Outfit', sans-serif;
  color: #1e293b;
  background: white;
  transition: all 0.25s;
}

.form-group input::placeholder {
  color: #94a3b8;
}

.form-group input:focus {
  outline: none;
  border-color: #0088cc;
  box-shadow: 0 0 0 3px rgba(0, 136, 204, 0.12);
  background: white;
}

/* Password field with toggle */
.password-wrapper {
  position: relative;
}

.password-wrapper input {
  padding-right: 48px;
}

.toggle-pass {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  color: #94a3b8;
  display: flex;
  align-items: center;
  transition: color 0.2s;
}

.toggle-pass svg {
  width: 18px;
  height: 18px;
}

.toggle-pass:hover {
  color: #0a3a6a;
}

/* ─── SUBMIT BUTTON ───────────────────────────────── */
.btn-login {
  width: 100%;
  padding: 15px;
  background: linear-gradient(135deg, #0a3a6a 0%, #0077b3 100%);
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: 700;
  font-family: 'Outfit', sans-serif;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 52px;
  margin-top: 8px;
  box-shadow: 0 4px 15px rgba(10, 58, 106, 0.3);
  letter-spacing: 0.3px;
}

.btn-login:hover:not(:disabled) {
  background: linear-gradient(135deg, #0d4a8a 0%, #0088cc 100%);
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(10, 58, 106, 0.4);
}

.btn-login:active:not(:disabled) {
  transform: translateY(0);
}

.btn-login:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.loader {
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top: 3px solid white;
  width: 22px;
  height: 22px;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

/* ─── FOOTER LINKS ────────────────────────────────── */
.form-footer {
  margin-top: 28px;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 24px;
  border-top: 1px solid #e2e8f0;
}

.back-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  color: #64748b;
  text-decoration: none;
  font-size: 0.88rem;
  transition: color 0.2s;
}

.back-link:hover {
  color: #0a3a6a;
}

.register-link {
  font-size: 0.88rem;
  color: #64748b;
}

.register-link a {
  color: #0088cc;
  font-weight: 700;
  text-decoration: none;
}

.register-link a:hover {
  text-decoration: underline;
}

/* ─── RESPONSIVE ──────────────────────────────────── */
@media (max-width: 900px) {
  .login-wrapper {
    flex-direction: column;
    min-height: 100vh;
  }

  .left-panel {
    flex: none;
    padding: 50px 30px 40px;
    min-height: 320px;
  }

  .left-headline h1 {
    font-size: 2.4rem;
  }

  .right-panel {
    flex: none;
    padding: 40px 24px;
  }
}

@media (max-width: 480px) {
  .left-panel {
    padding: 40px 24px 30px;
  }
  .left-headline h1 {
    font-size: 2rem;
  }
  .right-panel {
    padding: 30px 20px;
  }
}
</style>
