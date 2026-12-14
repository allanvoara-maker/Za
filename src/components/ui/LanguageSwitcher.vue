<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { usePortalI18n, type PortalLang } from '../../composables/usePortalI18n'

withDefaults(
  defineProps<{
    compact?: boolean
    dark?: boolean
  }>(),
  {
    compact: false,
    dark: false,
  },
)

const { lang, setLanguage, t } = usePortalI18n()
const isOpen = ref(false)
const dropdownRef = ref<HTMLElement | null>(null)

const options: Array<{ code: PortalLang; label: string; short: string }> = [
  { code: 'fr', label: 'Français', short: 'FR' },
  { code: 'en', label: 'English', short: 'EN' },
]

const toggleDropdown = () => {
  isOpen.value = !isOpen.value
}

const selectLanguage = (code: PortalLang) => {
  setLanguage(code)
  isOpen.value = false
}

const handleClickOutside = (event: MouseEvent) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target as Node)) {
    isOpen.value = false
  }
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('mousedown', handleClickOutside)
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('mousedown', handleClickOutside)
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div ref="dropdownRef" :class="['lang-switcher', { compact, dark, open: isOpen }]">
    <button
      type="button"
      class="lang-trigger"
      :aria-expanded="isOpen"
      aria-haspopup="listbox"
      :aria-label="t('lang.switchLabel')"
      @click="toggleDropdown"
    >
      <svg
        class="globe-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="2" y1="12" x2="22" y2="12"></line>
        <path
          d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
        ></path>
      </svg>
      <span class="current-lang-label">{{ lang === 'fr' ? 'Français' : 'English' }}</span>
      <svg
        class="chevron-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
    </button>

    <Transition name="scroll-dropdown">
      <div v-if="isOpen" class="lang-dropdown-panel" role="listbox">
        <div class="lang-dropdown-scroll">
          <button
            v-for="opt in options"
            :key="opt.code"
            type="button"
            role="option"
            :aria-selected="lang === opt.code"
            :class="['lang-option', { active: lang === opt.code }]"
            @click="selectLanguage(opt.code)"
          >
            <span class="opt-code">{{ opt.short }}</span>
            <span class="opt-label">{{ opt.label }}</span>
            <svg
              v-if="lang === opt.code"
              class="check-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.lang-switcher {
  position: relative;
  display: inline-block;
  z-index: 50;
}

.lang-trigger {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 15px;
  background: #0099cc;
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 9px;
  font-family: inherit;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 153, 204, 0.22);
  transition: background-color 0.2s ease, transform 0.15s ease, box-shadow 0.2s ease;
}

.lang-trigger:hover {
  background: #0080ab;
  box-shadow: 0 4px 12px rgba(0, 136, 204, 0.3);
}

.lang-switcher.compact .lang-trigger {
  padding: 6px 12px;
  font-size: 0.82rem;
  border-radius: 8px;
  background: #f1f5f9;
  color: #0a3a6a;
  border: 1px solid #cbd5e1;
  box-shadow: none;
}

.lang-switcher.compact .lang-trigger:hover {
  background: #e2e8f0;
  border-color: #94a3b8;
  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.08);
}

.lang-switcher.dark .lang-trigger {
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.22);
  backdrop-filter: blur(8px);
  box-shadow: none;
}

.lang-switcher.dark .lang-trigger:hover {
  background: rgba(255, 255, 255, 0.18);
}

.globe-icon {
  width: 15px;
  height: 15px;
  flex-shrink: 0;
}

.chevron-icon {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  transition: transform 0.22s ease;
}

.lang-switcher.open .chevron-icon {
  transform: rotate(180deg);
}

.lang-dropdown-panel {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  min-width: 168px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  box-shadow: 0 12px 28px rgba(10, 58, 106, 0.16), 0 2px 6px rgba(0, 0, 0, 0.05);
  overflow: hidden;
  z-index: 200;
}

.lang-dropdown-scroll {
  max-height: 140px;
  overflow-y: auto;
  padding: 5px;
  display: flex;
  flex-direction: column;
  gap: 3px;
  scrollbar-width: thin;
  scrollbar-color: #cbd5e1 transparent;
}

.lang-dropdown-scroll::-webkit-scrollbar {
  width: 5px;
}

.lang-dropdown-scroll::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 4px;
}

.lang-option {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 9px 11px;
  border: none;
  border-radius: 7px;
  background: transparent;
  color: #334155;
  font-family: inherit;
  font-size: 0.88rem;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.lang-option:hover {
  background: #f1f5f9;
  color: #0a3a6a;
}

.lang-option.active {
  background: rgba(0, 136, 204, 0.1);
  color: #0088cc;
}

.opt-code {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 26px;
  height: 20px;
  padding: 0 5px;
  border-radius: 5px;
  background: #e2e8f0;
  color: #475569;
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.4px;
}

.lang-option.active .opt-code {
  background: #0088cc;
  color: #ffffff;
}

.opt-label {
  flex: 1;
}

.check-icon {
  width: 14px;
  height: 14px;
  color: #0088cc;
  flex-shrink: 0;
}

/* Smooth scrolling unroll animation */
.scroll-dropdown-enter-active,
.scroll-dropdown-leave-active {
  transition: max-height 0.24s cubic-bezier(0.16, 1, 0.3, 1),
    opacity 0.18s ease,
    transform 0.24s cubic-bezier(0.16, 1, 0.3, 1);
  transform-origin: top right;
  max-height: 140px;
}

.scroll-dropdown-enter-from,
.scroll-dropdown-leave-to {
  max-height: 0;
  opacity: 0;
  transform: translateY(-6px);
}
</style>
