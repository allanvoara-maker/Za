<script setup lang="ts">
</script>

<template>
  <div class="top-bar">
    <div class="container top-bar-content">
      <div class="top-left">
        <span class="badge">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 13px; height: 13px; margin-right: 6px;">
            <circle cx="12" cy="12" r="10"></circle>
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
          </svg>
          République de Madagascar — Office Malgache de la Propriété Industrielle
        </span>
      </div>
      <div class="top-right">
        <a href="mailto:omapi@moov.mg" class="link">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 13px; height: 13px; margin-right: 4px;">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
            <polyline points="22,6 12,13 2,6"></polyline>
          </svg>
          omapi@moov.mg
        </a>
        <a href="tel:+261344315236" class="link">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 13px; height: 13px; margin-right: 4px;">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
          </svg>
          (261 34) 43 152 36
        </a>
        <a href="#" class="link highlight">CONCOURS NATIONAL D'INNOVATION</a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.top-bar {
  background: #031427;
  color: rgba(255, 255, 255, 0.75);
  padding: 8px 0;
  font-size: 0.82rem;
  font-weight: 500;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.top-bar-content {
  max-width: 1680px;
  width: 100%;
  margin: 0 auto;
  padding: 0 48px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.badge {
  display: inline-flex;
  align-items: center;
  color: rgba(255, 255, 255, 0.85);
  font-weight: 500;
}

.top-right {
  display: flex;
  align-items: center;
  gap: 18px;
}

.link {
  display: inline-flex;
  align-items: center;
  color: rgba(255, 255, 255, 0.7);
  transition: color 0.2s ease;
}

.link:hover {
  color: #ffffff;
}

.highlight {
  color: #38bdf8;
  font-weight: 600;
  background: rgba(0, 136, 204, 0.15);
  padding: 2px 10px;
  border-radius: 12px;
  border: 1px solid rgba(56, 189, 248, 0.25);
}

.highlight:hover {
  background: rgba(0, 136, 204, 0.3);
  color: #ffffff;
}

@media (max-width: 900px) {
  .top-bar-content {
    flex-direction: column;
    gap: 8px;
    text-align: center;
  }
}
</style>
