<script setup lang="ts">
import { ref } from 'vue'

const subNavItems = [
  'Présentation',
  'Taxes de dépôt D.M',
  'Classification de Locarno',
  'Procédure de dépôt D.M',
  'Formulaire D.M',
  'Avantages',
]

const activeTab = ref(subNavItems[0])
</script>

<template>
  <main class="page-container fade-in">
    <!-- Sub Navigation Tabs -->
    <div class="sub-nav">
      <div class="container sub-nav-container">
        <button
          v-for="item in subNavItems"
          :key="item"
          :class="['tab-btn', { active: activeTab === item }]"
          @click="activeTab = item"
        >
          {{ item }}
        </button>
      </div>
    </div>

    <div class="container content-wrapper">
      <!-- Présentation Section -->
      <div v-if="activeTab === 'Présentation'" class="fade-in">
        <!-- Top Images Gallery -->
        <section class="gallery-section">
          <div class="image-box bg-furniture">
            <div class="image-overlay">
              <span class="gallery-tag">Design Industriel</span>
              <h4 class="gallery-title">Mobilier & Équipements</h4>
            </div>
          </div>
          <div class="image-box bg-wood">
            <div class="image-overlay">
              <span class="gallery-tag">Artisanat d'Art</span>
              <h4 class="gallery-title">Boiserie & Sculpture</h4>
            </div>
          </div>
          <div class="image-box bg-blueprint">
            <div class="image-overlay">
              <span class="gallery-tag">Horlogerie & Joaillerie</span>
              <h4 class="gallery-title">Montres & Bijouterie</h4>
            </div>
          </div>
        </section>

        <!-- Section 1: Qu'est ce qu'un dessin ou modèle industriel ? -->
        <section>
          <div class="section-banner dark-banner">
            <h2>Qu'est-ce qu'un dessin ou modèle industriel ?</h2>
          </div>
          <div class="info-row glass">
            <div class="model-visual-thumbnail bg-model-3d">
              <span class="thumbnail-badge">Flaconnage & 3D</span>
            </div>
            <div class="text-content">
              <p>
                Un dessin ou modèle industriel est constitué par l'<strong>aspect ornemental ou esthétique</strong>
                d'un objet. Il peut être :
              </p>
              <ul class="models-features-list">
                <li><strong>Tridimensionnel :</strong> la forme, le relief ou la surface volumique de l'objet (meuble, bouteille, flacon, véhicule...).</li>
                <li><strong>Bidimensionnel :</strong> un assemblage de lignes, de motifs, de textures ou de couleurs (motifs textiles, logos, imprimés...).</li>
              </ul>
            </div>
          </div>
        </section>

        <!-- Thick Divider -->
        <div class="thick-divider"></div>

        <!-- Section 2: Quels types de produits... -->
        <section>
          <div class="section-banner teal-banner">
            <h2>
              Quels types de produits peuvent être protégés au titre des dessins et modèles
              industriels ?
            </h2>
          </div>
          <div class="info-row reverse glass">
            <div class="text-content flex-grow">
              <p>
                Les dessins et modèles industriels s'appliquent aux créations les plus diversifiées de
                l'<strong>industrie</strong> et de l'<strong>artisanat</strong> :
              </p>
              <p class="models-product-chips">
                <span class="p-chip">Montres & Bijouterie</span>
                <span class="p-chip">Textiles & Mode</span>
                <span class="p-chip">Artisanat Malgache</span>
                <span class="p-chip">Mobilier & Décoration</span>
                <span class="p-chip">Appareils Électriques</span>
                <span class="p-chip">Emballages & Flacons</span>
              </p>
            </div>
            <div class="model-visual-thumbnail bg-model-watch">
              <span class="thumbnail-badge">Horlogerie & Mode</span>
            </div>
          </div>
        </section>

        <!-- Centered Highlight Text -->
        <section class="highlight-text-container">
          <h3 class="highlight-text">
            POUR ÊTRE ADMIS À L'ENREGISTREMENT, LE DESSIN OU MODÈLE INDUSTRIEL DOIT ÊTRE NOUVEAU OU
            ORIGINAL ET NE DOIT PAS ÊTRE FONCTIONNEL
          </h3>
        </section>

        <!-- Section 3: Que faire pour demander l'enregistrement... -->
        <section class="steps-section glass">
          <h3 class="text-orange text-center mb-30">
            Que faire pour demander l'enregistrement d'un dessin ou modèle industriel ?
          </h3>
          <div class="row-section">
            <div class="icon-circle large-icon dark-blue">
              <svg viewBox="0 0 24 24" fill="currentColor" class="w-12 h-12">
                <path
                  d="M14 2H6C4.897 2 4 2.897 4 4V20C4 21.103 4.897 22 6 22H18C19.103 22 20 21.103 20 20V8L14 2ZM18 20H6V4H13V9H18V20Z"
                />
              </svg>
            </div>
            <div class="green-box">
              <ul class="styled-list no-bullet">
                <li><strong>- Remplir 3 exemplaires du formulaire de dépôt.</strong></li>
                <li>
                  <strong
                    >- Fournir trois photos du dessin ou modèle signées au verso et à mettre dans
                    une enveloppe.</strong
                  >
                </li>
                <li>
                  <strong
                    >- Fournir trois exemplaires d'une légende explicative du dessin ou
                    modèle.</strong
                  >
                </li>
                <li><strong>- Payer les taxes prescrites.</strong></li>
              </ul>
            </div>
          </div>
        </section>
      </div>

      <!-- Taxes de dépôt D.M -->
      <div v-else-if="activeTab === 'Taxes de dépôt D.M'" class="fade-in">
        <h2 class="text-center mb-40" style="color: var(--primary-blue)">
          Taxes en matière de Dessins et Modèles Industriels
        </h2>
        <div
          class="glass"
          style="
            padding: 40px;
            text-align: center;
            border-radius: 12px;
            max-width: 800px;
            margin: 0 auto;
          "
        >
          <h3 class="mb-20 text-orange">BARÈME DES TAXES (Arrêté n° 12285/2013)</h3>
          <p class="mb-30" style="color: var(--text-dark); line-height: 1.6">
            Les taxes relatives au dépôt et au maintien en vigueur des dessins et modèles
            industriels sont définies par le barème officiel de l'OMAPI.
          </p>
          <p style="color: var(--text-light); font-style: italic">
            (Le tableau détaillé des taxes D.M sera bientôt disponible en ligne. Veuillez contacter
            l'OMAPI pour plus de détails ou vous référer au barème officiel.)
          </p>
        </div>
      </div>

      <!-- Classification de Locarno -->
      <div v-else-if="activeTab === 'Classification de Locarno'" class="fade-in">
        <div class="pct-section">
          <div class="classification-card">
            <!-- Top brand accent line -->
            <div class="classification-card-accent"></div>

            <div class="classification-card-content">
              <!-- Pill badge -->
              <div class="classification-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="badge-icon">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="2" y1="12" x2="22" y2="12"></line>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                </svg>
                <span>Classification Internationale de Locarno (OMPI)</span>
              </div>

              <h2 class="classification-title">Classification des Dessins et Modèles Industriels</h2>
              
              <p class="classification-description">
                La <strong>Classification de Locarno</strong> est le système international de référence administré par l'OMPI pour classer et indexer les dessins et modèles industriels selon 32 classes de produits.
              </p>

              <!-- Information Grid -->
              <div class="classification-info-grid">
                <div class="classification-info-item">
                  <div class="classification-info-icon blue">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 20px; height: 20px;">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                      <line x1="3" y1="9" x2="21" y2="9"></line>
                      <line x1="9" y1="21" x2="9" y2="9"></line>
                    </svg>
                  </div>
                  <div class="classification-info-text">
                    <strong>32 classes de produits</strong>
                    <span>Regroupement structuré de toutes les catégories d'objets et créations visuelles</span>
                  </div>
                </div>

                <div class="classification-info-item">
                  <div class="classification-info-icon orange">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 20px; height: 20px;">
                      <circle cx="12" cy="12" r="10"></circle>
                      <polygon points="12 8 8 12 12 16 16 12 12 8"></polygon>
                    </svg>
                  </div>
                  <div class="classification-info-text">
                    <strong>219 sous-classes précises</strong>
                    <span>Indexation fine assurant une recherche d'antériorité et une protection fiables</span>
                  </div>
                </div>
              </div>

              <!-- Action Link Button -->
              <div class="classification-action-area">
                <a
                  href="http://www.wipo.int/classifications/locarno/locpub/en/fr/?lang=fr&menulang=fr"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-classification-action"
                >
                  <span>Consulter la Classification de Locarno sur l'OMPI</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="width: 16px; height: 16px;">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                    <polyline points="15 3 21 3 21 9"></polyline>
                    <line x1="10" y1="14" x2="21" y2="3"></line>
                  </svg>
                </a>
                <span class="classification-action-note">Accès direct au répertoire officiel de l'OMPI pour identifier la classe de vos modèles</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Procédure de dépôt D.M -->
      <div v-else-if="activeTab === 'Procédure de dépôt D.M'" class="fade-in">
        <div class="procedure-section text-center">
          <h2 class="mb-30" style="color: var(--primary-blue)">
            Procédure de traitement des demandes
          </h2>
          <p class="mb-30" style="color: var(--text-dark)">
            Procédure de traitement des demandes d'enregistrement des dessins et modèles.
          </p>
          <div class="infographic-container mb-30">
            <div class="placeholder-infographic">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="icon-large"
                style="width: 4rem; height: 4rem; margin-bottom: 15px; color: var(--secondary-blue)"
              >
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
              </svg>
              <p>Schéma interactif ou infographie à venir</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Formulaire D.M -->
      <div v-else-if="activeTab === 'Formulaire D.M'" class="fade-in">
        <h2 class="text-center mb-40" style="color: var(--primary-blue)">
          Formulaires en matière des Dessins ou Modèles Industriels
        </h2>
        <p class="text-center mb-30 text-light-grey">
          Cliquez sur un document pour télécharger le formulaire de votre choix.
        </p>
        <div class="docs-grid">
          <a
            href="http://www.omapi.mg/assets/f12_dessmod_multi.doc"
            target="_blank"
            class="doc-card glass-hover"
          >
            <div class="doc-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                style="width: 24px; height: 24px; color: var(--secondary-blue)"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
              </svg>
            </div>
            <div class="doc-title">DEMANDE D'ENREGISTREMENT D'UN DESSIN OU MODÈLE (multiple)</div>
          </a>
          <a
            href="http://www.omapi.mg/assets/n_f12_dess__mod_simplertf.rtf"
            target="_blank"
            class="doc-card glass-hover"
          >
            <div class="doc-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                style="width: 24px; height: 24px; color: var(--secondary-blue)"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
              </svg>
            </div>
            <div class="doc-title">DEMANDE D'ENREGISTREMENT D'UN DESSIN OU MODÈLE (simple)</div>
          </a>
          <a
            href="http://www.omapi.mg/assets/n_13_renouvellement_enregistrement_d_m.rtf"
            target="_blank"
            class="doc-card glass-hover"
          >
            <div class="doc-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                style="width: 24px; height: 24px; color: var(--secondary-blue)"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
              </svg>
            </div>
            <div class="doc-title">DEMANDE DE RENOUVELLEMENT D'UN DESSIN OU MODÈLE</div>
          </a>
          <a
            href="http://www.omapi.mg/assets/n_3_inscription_modification.doc"
            target="_blank"
            class="doc-card glass-hover"
          >
            <div class="doc-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                style="width: 24px; height: 24px; color: var(--secondary-blue)"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
              </svg>
            </div>
            <div class="doc-title">DEMANDE D'INSCRIPTION D'UNE MODIFICATION</div>
          </a>
          <a
            href="http://www.omapi.mg/assets/n_2_concession_de_licence.doc"
            target="_blank"
            class="doc-card glass-hover"
          >
            <div class="doc-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                style="width: 24px; height: 24px; color: var(--secondary-blue)"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
              </svg>
            </div>
            <div class="doc-title">DEMANDE D'INSCRIPTION D'UNE CONCESSION DE LICENCE</div>
          </a>
          <a
            href="http://www.omapi.mg/assets/n14_transfert-de-dessin-ou-modele.rtf"
            target="_blank"
            class="doc-card glass-hover"
          >
            <div class="doc-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                style="width: 24px; height: 24px; color: var(--secondary-blue)"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
              </svg>
            </div>
            <div class="doc-title">DEMANDE DE TRANSFERT DE DESSIN OU MODÈLE</div>
          </a>
        </div>
      </div>

      <!-- Avantages -->
      <div v-else-if="activeTab === 'Avantages'" class="fade-in">
        <h2 class="text-center mb-40" style="color: var(--primary-blue)">
          Comment protéger un dessin ou modèle industriel ?
        </h2>
        <div class="protection-section">
          <div class="bordered-box">
            <h4>Protection Légale à Madagascar</h4>
            <p>
              Pour bénéficier d'une protection légale à Madagascar, un dessin ou modèle industriel
              doit être enregistré auprès de l'Office Malgache de la Propriété Industrielle (OMAPI)
              conformément à l'ordonnance n° 89-019 du 31 juillet 1989 instituant un régime pour la
              protection de la propriété industrielle et les décrets d'application y subséquents
              (décrets n° 92-993 et n° 92-994 du 2 décembre 1992).
            </p>
          </div>

          <div class="bottom-legal-text glass">
            <h4 class="mb-20 text-orange">Les Avantages de l'Enregistrement</h4>
            <p>
              L'enregistrement du dessin ou modèle industriel confère à son titulaire le droit
              d'interdire aux tiers l'exploitation du dessin ou modèle industriel
              (fabrication/reproduction, imitation, vente, importation, etc.) sans son autorisation.
            </p>
            <p>
              La durée de la protection est de
              <strong>5 ans à compter de la date de dépôt</strong> et peut être prolongée, à la
              demande, pour 2 périodes successives de 5 ans chacune.
            </p>
            <p>
              Si vous constatez qu'un tiers porte atteinte à vos droits (copie non autorisée,
              contrefaçon, etc.), vous avez le droit de porter l'affaire auprès de la juridiction
              compétente sur présentation du certificat d'enregistrement du dessin ou modèle.
            </p>
            <p>
              Comme toute propriété, vous pouvez céder vos droits attachés au dessin ou modèle
              enregistré ou accorder à un tiers une licence pour son exploitation (dans ce cas, vous
              restez titulaire de tous les droits).
            </p>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped>
.page-container {
  min-height: 80vh;
  padding-bottom: 60px;
}

/* Sub Navigation */
.sub-nav {
  background: var(--white);
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.02);
  margin-bottom: 30px;
}

.sub-nav-container {
  display: flex;
  justify-content: center;
  overflow-x: auto;
  gap: 20px;
  padding: 0 10px;
}

.sub-nav-container::-webkit-scrollbar {
  height: 4px;
}
.sub-nav-container::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.1);
  border-radius: 4px;
}

.tab-btn {
  background: transparent;
  color: var(--text-light);
  font-weight: 600;
  font-size: 0.95rem;
  padding: 15px 30px;
  white-space: nowrap;
  position: relative;
  transition: all 0.3s;
}

.tab-btn:hover {
  color: var(--primary-blue);
  background: rgba(0, 0, 0, 0.02);
}
.tab-btn.active {
  color: var(--primary-blue);
}
.tab-btn.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background: var(--accent-orange);
}

/* Image Gallery */
.gallery-section {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-bottom: 40px;
}

.image-box {
  height: 230px;
  border-radius: 16px;
  overflow: hidden;
  position: relative;
  background-size: cover;
  background-position: center;
  box-shadow: 0 10px 25px rgba(10, 58, 106, 0.1);
  border: 1px solid rgba(226, 232, 240, 0.8);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
}

.image-box:hover {
  transform: translateY(-5px);
  box-shadow: 0 18px 40px rgba(10, 58, 106, 0.18);
}

.image-overlay {
  position: absolute;
  inset: 0;
  padding: 22px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: flex-start;
  text-align: left;
}

.gallery-tag {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: #ffffff;
  padding: 4px 12px;
  border-radius: 20px;
  margin-bottom: 6px;
  border: 1px solid rgba(255, 255, 255, 0.35);
}

.gallery-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
  line-height: 1.3;
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.5);
}

/* Authentic Photography Backgrounds */
.bg-furniture {
  background-color: #0A3A6A;
  background-image: linear-gradient(180deg, rgba(10, 58, 106, 0.08) 0%, rgba(10, 25, 47, 0.72) 100%),
    url('https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80');
}
.bg-wood {
  background-color: #b45309;
  background-image: linear-gradient(180deg, rgba(180, 83, 9, 0.1) 0%, rgba(10, 25, 47, 0.75) 100%),
    url('https://images.unsplash.com/photo-1678479148971-e551b66c89cb?auto=format&fit=crop&w=800&q=80');
}
.bg-blueprint {
  background-color: #0088CC;
  background-image: linear-gradient(180deg, rgba(0, 136, 204, 0.08) 0%, rgba(10, 25, 47, 0.75) 100%),
    url('https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80');
}

/* Section Banners */
.section-banner {
  padding: 16px 24px;
  border-radius: 14px 14px 0 0;
  margin-bottom: 0;
}

.section-banner h2 {
  font-size: 1.15rem;
  font-weight: 700;
  margin: 0;
  text-align: center;
  color: var(--white);
  letter-spacing: -0.2px;
}

.dark-banner {
  background: linear-gradient(135deg, #0A3A6A 0%, #0D5091 100%);
}
.teal-banner {
  background: linear-gradient(135deg, #0088CC 0%, #0077B3 100%);
}

/* Info Rows */
.info-row {
  display: flex;
  align-items: center;
  gap: 30px;
  padding: 36px 40px;
  border-radius: 0 0 14px 14px;
  margin-bottom: 36px;
  background: rgba(255, 255, 255, 0.85);
  box-shadow: 0 8px 30px rgba(10, 58, 106, 0.05);
  border: 1px solid #e8edf4;
  border-top: none;
}

.info-row.reverse {
  flex-direction: row-reverse;
}

.model-visual-thumbnail {
  width: 170px;
  height: 140px;
  border-radius: 14px;
  overflow: hidden;
  position: relative;
  background-size: cover;
  background-position: center;
  box-shadow: 0 8px 24px rgba(10, 58, 106, 0.12);
  border: 1px solid rgba(226, 232, 240, 0.9);
  flex-shrink: 0;
  display: flex;
  align-items: flex-end;
  padding: 10px;
}

.bg-model-3d {
  background-color: #0A3A6A;
  background-image: linear-gradient(180deg, rgba(10, 58, 106, 0.1) 0%, rgba(10, 25, 47, 0.78) 100%),
    url('https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=400&q=80');
}

.bg-model-watch {
  background-color: #0088CC;
  background-image: linear-gradient(180deg, rgba(0, 136, 204, 0.1) 0%, rgba(10, 25, 47, 0.78) 100%),
    url('https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80');
}

.thumbnail-badge {
  font-size: 0.68rem;
  font-weight: 700;
  background: rgba(255, 255, 255, 0.92);
  color: #0a3a6a;
  padding: 3px 8px;
  border-radius: 6px;
  letter-spacing: 0.2px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
}

.models-features-list {
  list-style: none;
  padding: 0;
  margin: 12px 0 0 0;
}

.models-features-list li {
  position: relative;
  padding-left: 20px;
  margin-bottom: 8px;
  font-size: 0.95rem;
  line-height: 1.5;
  color: #475569;
}

.models-features-list li::before {
  content: '•';
  position: absolute;
  left: 4px;
  top: -1px;
  color: #0088cc;
  font-size: 1.2rem;
  font-weight: bold;
}

.models-product-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}

.p-chip {
  display: inline-block;
  background: rgba(10, 58, 106, 0.06);
  color: #0a3a6a;
  font-weight: 600;
  font-size: 0.8rem;
  padding: 6px 14px;
  border-radius: 20px;
  border: 1px solid rgba(10, 58, 106, 0.12);
  transition: all 0.2s;
}

.p-chip:hover {
  background: #0a3a6a;
  color: #ffffff;
  transform: translateY(-1px);
}

/* Thick Divider */
.thick-divider {
  height: 12px;
  background: #00897b;
  width: 100%;
  margin: 40px 0;
}

/* Highlight Text */
.highlight-text-container {
  text-align: center;
  padding: 30px 0;
  margin-bottom: 20px;
}

.highlight-text {
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--text-dark);
  line-height: 1.6;
  max-width: 800px;
  margin: 0 auto;
  letter-spacing: 0.5px;
}

/* Steps Section */
.steps-section {
  padding: 40px;
  border-radius: 16px;
  margin-bottom: 50px;
}

.text-orange {
  color: #e87a5d;
  font-size: 1.25rem;
  font-weight: 600;
}
.mb-20 {
  margin-bottom: 20px;
}
.mb-30 {
  margin-bottom: 30px;
}
.mb-40 {
  margin-bottom: 40px;
}

.row-section {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 40px;
}

.green-box {
  background: #39b5b2;
  color: var(--white);
  padding: 25px 35px;
  border-radius: 8px;
  box-shadow: 0 10px 20px rgba(57, 181, 178, 0.3);
  max-width: 700px;
}

.styled-list.no-bullet {
  padding: 0;
  list-style: none;
}

.styled-list.no-bullet li {
  margin-bottom: 10px;
  font-size: 1.05rem;
  line-height: 1.5;
}

/* Bordered Box */
.bordered-box {
  background: #fdfaf6;
  border: 1px solid #e0e0e0;
  border-right: 6px solid #e8955d;
  padding: 30px 40px;
  border-radius: 8px;
  max-width: 800px;
  margin: 0 auto 40px auto;
  text-align: center;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.03);
}

.bordered-box h4 {
  font-size: 1.2rem;
  color: var(--text-dark);
  margin-bottom: 15px;
}

.bordered-box p {
  color: var(--text-light);
  line-height: 1.6;
  font-size: 0.95rem;
}

/* Bottom Legal Text */
.bottom-legal-text {
  padding: 30px 40px;
  border-radius: 12px;
  border-left: 4px solid var(--primary-blue);
  max-width: 800px;
  margin: 0 auto;
}

.bottom-legal-text p {
  margin-bottom: 15px;
  font-size: 0.95rem;
  line-height: 1.6;
  color: var(--text-dark);
}

.bottom-legal-text p:last-child {
  margin-bottom: 0;
}

.w-8 {
  width: 32px;
  height: 32px;
}
.w-12 {
  width: 48px;
  height: 48px;
}

/* ── Classification Section ── */
.pct-section {
  padding: 40px 0;
  display: flex;
  justify-content: center;
}

.classification-card {
  background: var(--white);
  max-width: 840px;
  width: 100%;
  border-radius: 20px;
  box-shadow: 0 16px 40px rgba(10, 58, 106, 0.08), 0 1px 3px rgba(0, 0, 0, 0.03);
  border: 1px solid #e8edf4;
  overflow: hidden;
  position: relative;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.classification-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 22px 50px rgba(10, 58, 106, 0.12);
}

.classification-card-accent {
  height: 4px;
  background: linear-gradient(90deg, var(--primary-blue) 0%, var(--secondary-blue) 60%, var(--accent-orange) 100%);
}

.classification-card-content {
  padding: 48px 44px;
  text-align: center;
}

.classification-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(10, 58, 106, 0.06);
  color: var(--primary-blue);
  padding: 7px 18px;
  border-radius: 30px;
  font-weight: 700;
  font-size: 0.8rem;
  letter-spacing: 0.3px;
  border: 1px solid rgba(10, 58, 106, 0.12);
  margin-bottom: 22px;
}

.classification-badge .badge-icon {
  width: 14px;
  height: 14px;
  color: var(--secondary-blue);
}

.classification-title {
  font-size: 1.65rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin-bottom: 14px;
  letter-spacing: -0.3px;
  line-height: 1.3;
}

.classification-description {
  max-width: 680px;
  margin: 0 auto 34px auto;
  font-size: 0.98rem;
  line-height: 1.7;
  color: #475569;
}

.classification-info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
  max-width: 740px;
  margin: 0 auto 36px auto;
  text-align: left;
}

.classification-info-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 18px 22px;
  background: #f8fafc;
  border-radius: 14px;
  border: 1px solid #e2e8f0;
  transition: all 0.2s ease;
}

.classification-info-item:hover {
  background: #ffffff;
  border-color: #cbd5e1;
  box-shadow: 0 4px 14px rgba(10, 58, 106, 0.06);
  transform: translateY(-1px);
}

.classification-info-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.classification-info-icon.blue {
  background: rgba(10, 58, 106, 0.08);
  color: var(--primary-blue);
}

.classification-info-icon.orange {
  background: rgba(242, 97, 34, 0.1);
  color: var(--accent-orange);
}

.classification-info-text {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.classification-info-text strong {
  color: var(--primary-blue);
  font-size: 0.93rem;
  font-weight: 700;
}

.classification-info-text span {
  color: #64748b;
  font-size: 0.82rem;
  line-height: 1.45;
}

.classification-action-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.btn-classification-action {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 13px 28px;
  border-radius: 12px;
  font-weight: 600;
  font-size: 0.93rem;
  background: var(--primary-blue);
  color: #ffffff;
  text-decoration: none;
  box-shadow: 0 4px 14px rgba(10, 58, 106, 0.28);
  transition: all 0.2s ease;
  font-family: inherit;
  letter-spacing: 0.1px;
}

.btn-classification-action:hover {
  background: var(--secondary-blue);
  box-shadow: 0 6px 20px rgba(0, 136, 204, 0.35);
  transform: translateY(-1px);
}

.classification-action-note {
  font-size: 0.8rem;
  color: #94a3b8;
  font-style: italic;
}

/* Formulaire Section */
.docs-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 15px;
}

.doc-card {
  display: flex;
  align-items: center;
  padding: 15px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  text-decoration: none;
  color: #334155;
  transition: all 0.3s ease;
}
.doc-card:hover {
  background: var(--white);
  box-shadow: 0 4px 15px rgba(0, 136, 204, 0.15);
  transform: translateY(-2px);
  border-color: #bae6fd;
}
.doc-icon {
  font-size: 1.5rem;
  margin-right: 15px;
}
.doc-title {
  font-size: 0.9rem;
  font-weight: 500;
  line-height: 1.4;
}
.text-light-grey {
  color: #64748b;
}

/* Procedure Section */
.procedure-section {
  padding: 40px 0;
}
.infographic-container {
  display: flex;
  justify-content: center;
  margin: 0 auto;
}
.placeholder-infographic {
  background: #f1f5f9;
  border: 2px dashed #cbd5e1;
  border-radius: 12px;
  width: 100%;
  max-width: 800px;
  height: 400px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: #64748b;
}
.icon-large {
  font-size: 4rem;
  margin-bottom: 15px;
}

@media (max-width: 992px) {
  .gallery-section {
    grid-template-columns: 1fr;
  }
  .info-row,
  .info-row.reverse,
  .row-section {
    flex-direction: column;
    text-align: center;
  }
  .icons-group {
    justify-content: center;
  }
}
</style>
