<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const navItems = [
  { name: 'Accueil', path: '/' },
  { name: 'Marques', path: '/marques' },
  { name: 'Noms Commerciaux', path: '/noms-commerciaux' },
  { name: "Brevet d'Invention", path: '/brevets' },
  { name: 'Dessins ou Modèles', path: '/modeles' },
  { name: 'Application de droit', path: '/droit' },
  { name: 'Guides', path: '/guides' }
]

const mobileMenuOpen = ref(false)
</script>

<template>
  <nav class="navbar">
    <div class="nav-container">
      
      <!-- Brand Identity (clean, minimalist) -->
      <router-link to="/" class="brand-link">
        <img src="/favicon.png" alt="OMAPI Logo" class="brand-logo" />
        <div class="brand-text">
          <span class="brand-name">OMAPI</span>
          <span class="brand-sub">OFFICE MALGACHE DE LA PROPRIÉTÉ INDUSTRIELLE</span>
        </div>
      </router-link>

      <!-- Mobile Hamburger Button -->
      <button class="mobile-menu-btn" @click="mobileMenuOpen = !mobileMenuOpen" aria-label="Menu">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 24px; height: 24px;">
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </button>

      <!-- Minimalist Navigation Menu with Single Continuous Bottom Line -->
      <div :class="['nav-menu', { 'mobile-open': mobileMenuOpen }]">
        <ul class="nav-list">
          <li v-for="item in navItems" :key="item.name" class="nav-item">
            <router-link 
              :to="item.path" 
              :class="['nav-link', { 'active': route.path === item.path }]"
              @click="mobileMenuOpen = false"
            >
              {{ item.name }}
            </router-link>
          </li>
        </ul>

        <!-- Portal Access Button -->
        <router-link to="/login" class="portal-cta-btn" @click="mobileMenuOpen = false">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="width: 14px; height: 14px; opacity: 0.9;">
            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
            <polyline points="10 17 15 12 10 7"/>
            <line x1="15" y1="12" x2="3" y2="12"/>
          </svg>
          <span>Portail E-Branding</span>
        </router-link>
      </div>

    </div>
  </nav>
</template>

<style scoped>
/* ─── MINIMALIST NAVBAR WITH SINGLE BOTTOM LINE ─── */
.navbar {
  background: #061e38;
  position: sticky;
  top: 0;
  z-index: 1000;
  width: 100%;
  /* The single crisp continuous line below the entire navigation */
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  transition: all 0.3s ease;
}

.nav-container {
  max-width: 1680px;
  width: 100%;
  margin: 0 auto;
  padding: 0 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 76px;
  gap: 16px;
}

/* Brand Link */
.brand-link {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  flex-shrink: 0;
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.brand-link:hover {
  opacity: 0.92;
  transform: translateY(-1px);
}

.brand-logo {
  width: 38px;
  height: 38px;
  object-fit: contain;
  filter: drop-shadow(0 2px 6px rgba(0, 136, 204, 0.4));
}

.brand-text {
  display: flex;
  flex-direction: column;
}

.brand-name {
  color: #ffffff;
  font-size: 1.4rem;
  font-weight: 800;
  letter-spacing: 0.8px;
  line-height: 1.1;
}

.brand-sub {
  color: rgba(255, 255, 255, 0.55);
  font-size: 0.58rem;
  letter-spacing: 0.5px;
  font-weight: 600;
}

/* Menu & Links */
.nav-menu {
  display: flex;
  align-items: center;
  gap: 18px;
  height: 100%;
  flex-shrink: 0;
}

.nav-list {
  display: flex;
  align-items: center;
  list-style: none;
  margin: 0;
  padding: 0;
  height: 100%;
  gap: 2px;
}

.nav-item {
  position: relative;
  height: 100%;
  display: flex;
  align-items: center;
}

/* Minimalist link style matching the reference */
.nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  height: 100%;
  padding: 0 12px;
  color: rgba(255, 255, 255, 0.68);
  font-weight: 600;
  font-size: 0.80rem;
  letter-spacing: 0.7px;
  text-transform: uppercase;
  white-space: nowrap;
  text-decoration: none;
  background: transparent;
  border-radius: 0;
  transition: color 0.25s ease;
}

/* Single line indicator: sits directly on the bottom border */
.nav-link::after {
  content: '';
  position: absolute;
  bottom: -1px; /* perfectly flush with the navbar's single border-bottom line */
  left: 0;
  width: 100%;
  height: 2.5px;
  background: #38bdf8;
  transform: scaleX(0);
  transform-origin: center;
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.25s ease;
  box-shadow: 0 -1px 8px rgba(56, 189, 248, 0.5);
}

.nav-link:hover {
  color: #ffffff;
}

.nav-link:hover::after {
  transform: scaleX(1);
}

/* Active Page State */
.nav-link.active {
  color: #ffffff;
  font-weight: 700;
}

.nav-link.active::after {
  transform: scaleX(1);
  background: #0088CC;
  box-shadow: 0 -1px 8px rgba(0, 136, 204, 0.6);
}

/* Portal CTA button — OMAPI Blue, clean & professional */
.portal-cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #0088CC;
  color: #ffffff;
  border: none;
  padding: 9px 20px;
  border-radius: 8px;
  font-weight: 700;
  font-size: 0.82rem;
  letter-spacing: 0.5px;
  text-decoration: none;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  white-space: nowrap;
  box-shadow: 0 2px 10px rgba(0, 136, 204, 0.3);
}

.portal-cta-btn:hover {
  background: #0077b3;
  color: #ffffff;
  box-shadow: 0 6px 20px rgba(0, 136, 204, 0.45);
  transform: translateY(-1px);
}

.portal-cta-btn:active {
  transform: translateY(0);
  background: #006699;
  box-shadow: 0 2px 8px rgba(0, 136, 204, 0.3);
}

.mobile-menu-btn {
  display: none;
  background: transparent;
  color: #ffffff;
  padding: 8px;
  border-radius: 6px;
}

@media (max-width: 1160px) {
  .nav-link {
    padding: 0 10px;
    font-size: 0.78rem;
    letter-spacing: 0.5px;
  }
}

@media (max-width: 1024px) {
  .mobile-menu-btn {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .nav-menu {
    display: none;
    position: absolute;
    top: 76px;
    left: 0;
    width: 100%;
    height: auto;
    background: #061e38;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35);
    flex-direction: column;
    padding: 20px 24px;
    gap: 12px;
  }

  .nav-menu.mobile-open {
    display: flex;
  }

  .nav-list {
    flex-direction: column;
    width: 100%;
    height: auto;
    gap: 4px;
  }

  .nav-item {
    width: 100%;
    height: auto;
  }

  .nav-link {
    display: block;
    width: 100%;
    padding: 12px 14px;
  }

  .nav-link::after {
    display: none;
  }

  .portal-cta-btn {
    width: 100%;
    justify-content: center;
    margin-top: 8px;
  }
}
</style>
