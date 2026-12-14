<script setup lang="ts">
</script>

<template>
  <section class="hero-fullscreen">
    <!-- Animated background ambient glowing blobs -->
    <div class="hero-bg">
      <div class="blob blob-1"></div>
      <div class="blob blob-2"></div>
      <div class="blob blob-3"></div>
    </div>

    <div class="container hero-content fade-in">
      <div class="hero-text-area">
        <span class="badge">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 13px; height: 13px; margin-right: 6px;">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
          </svg>
          Édition {{ new Date().getFullYear() }}
        </span>
        <h1>Lancement officiel du<br> <span class="highlight">Concours National d'innovation</span></h1>
        <p>Rejoignez les esprits les plus brillants et présentez vos créations et inventions à l'échelle nationale.</p>
      </div>
      
      <div class="hero-visual">
        <div class="portrait-mesh">
          <div class="circle-portrait p1"></div>
          <div class="circle-portrait p2"></div>
          <div class="circle-portrait p3"></div>
          <div class="circle-portrait p4"></div>
          <div class="circle-portrait p5"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-fullscreen {
  position: relative;
  width: 100%;
  margin: 0;
  background: #ffffff;
  color: #0A3A6A;
  min-height: 560px;
  display: flex;
  align-items: center;
  overflow: hidden;
  padding: 70px 0;
}

.hero-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  z-index: 0;
  pointer-events: none;
}

.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  opacity: 0.16;
  animation: blobFloat 8s ease-in-out infinite alternate;
}

.blob-1 {
  top: -60px;
  left: -60px;
  width: 450px;
  height: 450px;
  background: #F26122;
}

.blob-2 {
  bottom: -80px;
  right: 5%;
  width: 500px;
  height: 500px;
  background: #0088CC;
  animation-delay: -3s;
}

.blob-3 {
  top: 30%;
  left: 45%;
  width: 350px;
  height: 350px;
  background: #38bdf8;
  opacity: 0.12;
  animation-delay: -5s;
}

@keyframes blobFloat {
  0% { transform: translate(0, 0) scale(1); }
  100% { transform: translate(30px, -25px) scale(1.08); }
}

.hero-content {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1600px;
  width: 100%;
  margin: 0 auto;
  padding: 0 48px;
  gap: 60px;
}

.hero-text-area {
  flex: 1.1;
}

.badge {
  display: inline-flex;
  align-items: center;
  background: rgba(10, 58, 106, 0.08);
  border: 1px solid rgba(10, 58, 106, 0.18);
  color: #0A3A6A;
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 0.88rem;
  font-weight: 700;
  margin-bottom: 22px;
}

h1 {
  font-size: 3.4rem;
  line-height: 1.12;
  font-weight: 800;
  margin-bottom: 22px;
  color: #0A3A6A;
  letter-spacing: -0.5px;
}

h1 .highlight {
  color: #0088CC;
  background: linear-gradient(135deg, #0A3A6A 0%, #0088CC 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

p {
  font-size: 1.15rem;
  line-height: 1.65;
  color: #334155;
  font-weight: 450;
  margin-bottom: 34px;
  max-width: 540px;
}

.primary-btn {
  display: inline-flex;
  align-items: center;
  background: linear-gradient(135deg, #F26122 0%, #ea580c 100%);
  color: #ffffff;
  padding: 16px 36px;
  font-size: 1.05rem;
  font-weight: 700;
  border-radius: 50px;
  box-shadow: 0 10px 25px rgba(242, 97, 34, 0.4);
  transition: all 0.3s ease;
  border: none;
}

.primary-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 30px rgba(242, 97, 34, 0.55);
  filter: brightness(1.08);
}

.hero-visual {
  flex: 0.9;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
}

.portrait-mesh {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  max-width: 420px;
}

.circle-portrait {
  position: absolute;
  border-radius: 50%;
  background: rgba(255,255,255,0.12);
  border: 3px solid rgba(255,255,255,0.6);
  backdrop-filter: blur(10px);
  box-shadow: 0 15px 35px rgba(0,0,0,0.25);
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.circle-portrait:hover {
  transform: scale(1.08) translateY(-8px);
  z-index: 10;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
}

.p1 { width: 140px; height: 140px; top: 10%; left: 8%; background: linear-gradient(135deg, #FF9A9E 0%, #FECFEF 100%); }
.p2 { width: 120px; height: 120px; top: 2%; right: 12%; background: linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%); }
.p3 { width: 185px; height: 185px; top: 32%; left: 28%; background: linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%); border-color: #ffffff; z-index: 5; }
.p4 { width: 110px; height: 110px; bottom: 12%; left: 8%; background: linear-gradient(135deg, #fccb90 0%, #d57eeb 100%); }
.p5 { width: 130px; height: 130px; bottom: 8%; right: 18%; background: linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%); }

@media (max-width: 992px) {
  h1 {
    font-size: 2.5rem;
  }
  .hero-content {
    flex-direction: column;
    text-align: center;
  }
  p {
    max-width: 100%;
    margin-left: auto;
    margin-right: auto;
  }
  .portrait-mesh {
    margin-top: 20px;
    max-width: 300px;
  }
}
</style>
