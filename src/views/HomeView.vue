<script setup lang="ts">
import HeroSection from '@/components/ui/HeroSection.vue'
import CTABanner from '@/components/ui/CTABanner.vue'
</script>

<template>
  <div class="home-page">
    <HeroSection />
    <CTABanner />
    
    <!-- Information & Services Section -->
    <section class="info-section fade-in">
      <div class="info-container">
        <div class="card card-info">
          <div class="card-icon blue-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
            </svg>
          </div>
          <div class="card-body">
            <h3>L'importance de la Propriété Industrielle</h3>
            <p>Protéger vos créations est essentiel pour la croissance économique et la compétitivité. L'OMAPI vous accompagne dans toutes vos démarches d'enregistrement et de protection de vos droits.</p>
            <router-link to="/presentation" class="card-link">
              En savoir plus sur l'OMAPI →
            </router-link>
          </div>
        </div>

        <div class="card card-services">
          <div class="card-icon orange-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
              <line x1="8" y1="21" x2="16" y2="21"></line>
              <line x1="12" y1="17" x2="12" y2="21"></line>
            </svg>
          </div>
          <div class="card-body">
            <h3>Nos Services Numériques</h3>
            <p class="mb-20">Découvrez nos nouveaux services en ligne pour faciliter vos dépôts de marques, brevets et dessins de manière rapide et sécurisée.</p>
            <router-link to="/login" class="btn-portal">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 15px; height: 15px; margin-right: 8px;">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
              Déposer en ligne sur le Portail
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-page {
  background: #f8fafc;
  min-height: 100%;
}

/* Light neutral section background matching the original layout */
.info-section {
  background: #f8fafc;
  width: 100%;
  padding: 64px 0 80px;
}

.info-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 52px;
  max-width: 1560px;
  margin: 0 auto;
  padding: 0 48px;
}

/* White cards ("cubes") with generous spacing & clean shadow */
.card {
  background: #ffffff;
  padding: 38px 36px;
  border-radius: 20px;
  box-shadow: 0 10px 30px -5px rgba(10, 58, 106, 0.08), 0 0 0 1px rgba(226, 232, 240, 0.85);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  display: flex;
  gap: 24px;
  align-items: flex-start;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 42px -10px rgba(10, 58, 106, 0.14), 0 0 0 1px rgba(0, 136, 204, 0.35);
}

.card-icon {
  width: 54px;
  height: 54px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.card-icon svg {
  width: 26px;
  height: 26px;
}

.blue-icon {
  background: rgba(10, 58, 106, 0.08);
  color: #0A3A6A;
}

.orange-icon {
  background: rgba(242, 97, 34, 0.1);
  color: #F26122;
}

.card-body {
  flex: 1;
}

.card-body h3 {
  color: #0A3A6A;
  margin-bottom: 12px;
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.35;
}

.card-body p {
  line-height: 1.65;
  color: #475569;
  font-size: 0.96rem;
  margin-bottom: 20px;
}

.card-link {
  color: #0088CC;
  font-weight: 700;
  font-size: 0.92rem;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  transition: all 0.2s;
}

.card-link:hover {
  color: #0A3A6A;
  transform: translateX(4px);
}

.mb-20 {
  margin-bottom: 20px;
}

.btn-portal {
  display: inline-flex;
  align-items: center;
  background: linear-gradient(135deg, #F26122 0%, #ea580c 100%);
  color: #ffffff;
  padding: 12px 24px;
  border-radius: 10px;
  text-decoration: none;
  font-weight: 700;
  font-size: 0.92rem;
  box-shadow: 0 4px 14px rgba(242, 97, 34, 0.3);
  transition: all 0.25s ease;
}

.btn-portal:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 22px rgba(242, 97, 34, 0.45);
  filter: brightness(1.06);
}

@media (max-width: 992px) {
  .info-container {
    grid-template-columns: 1fr;
    gap: 28px;
    padding: 0 24px;
  }
  .info-section {
    padding: 44px 0 60px;
  }
}
</style>
