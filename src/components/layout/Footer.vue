<script setup lang="ts">
</script>

<template>
  <footer class="footer">
    <div class="container footer-content">
      <div class="footer-brand">
        <img src="/favicon.png" alt="OMAPI" class="footer-logo" />
        <div class="footer-brand-text">
          <span class="footer-name">OMAPI</span>
          <span class="footer-sub">Office Malgache de la Propriété Industrielle</span>
        </div>
      </div>
      <div class="footer-links">
        <router-link to="/presentation" class="footer-link">L'OMAPI</router-link>
        <router-link to="/mandataires" class="footer-link">MANDATAIRES</router-link>
        <router-link to="/gopi" class="footer-link">GOPI</router-link>
        <router-link to="/procedures" class="footer-link">PROCÉDURES</router-link>
        <router-link to="/documents" class="footer-link">DOCUMENTS</router-link>
      </div>
      <div class="copyright">
        &copy; {{ new Date().getFullYear() }} OMAPI. Tous droits réservés.
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: linear-gradient(135deg, var(--secondary-blue) 0%, var(--primary-blue) 100%);
  color: rgba(255, 255, 255, 0.9);
  padding: 36px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.15);
  margin-top: auto;
}

.footer-content {
  max-width: 1680px;
  width: 100%;
  margin: 0 auto;
  padding: 0 48px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.footer-logo {
  width: 32px;
  height: 32px;
  object-fit: contain;
}

.footer-brand-text {
  display: flex;
  flex-direction: column;
}

.footer-name {
  color: #ffffff;
  font-weight: 800;
  font-size: 1.1rem;
  letter-spacing: 0.5px;
  line-height: 1.1;
}

.footer-sub {
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.72rem;
}

.footer-links {
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
}

.footer-link {
  font-weight: 600;
  color: rgba(255, 255, 255, 0.92);
  letter-spacing: 0.5px;
  text-decoration: none;
  font-size: 0.85rem;
  padding: 4px 8px;
  border-radius: 6px;
  transition: all 0.2s ease;
}

.footer-link:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.16);
}

.copyright {
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.82rem;
}

@media (max-width: 860px) {
  .footer-content {
    flex-direction: column;
    text-align: center;
    gap: 20px;
  }
  .footer-links {
    justify-content: center;
  }
}
</style>
