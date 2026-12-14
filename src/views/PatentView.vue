<script setup lang="ts">
import { ref } from 'vue'

const subNavItems = [
  'Présentation',
  'Taxes: Brevet',
  'Procédure de demande',
  'Formulaire',
  'PCT'
]

const activeTab = ref(subNavItems[0])

const infoTabs = ['BREVET ?', 'Invention ?', 'Brevetabilité']
const activeInfoTab = ref(infoTabs[0])

// Accordion data
const accordionItems = [
  { 
    title: "Quelles sortes d'invention ne sont pas brevetables ?", 
    open: false,
    contentHTML: `
      <ol class="styled-list-numbers">
        <li>les inventions dont l'exploitation est contraire à l'ordre public, aux bonnes mœurs et à la morale ainsi que les inventions pouvant porter atteinte à la santé humaine et animale, à la préservation des végétaux et à l'environnement ;</li>
        <li>les végétaux et les animaux autres que les micro-organismes ; les procédés essentiellement biologiques d'obtention de végétaux ou d'animaux, autres que les procédés non biologiques et microbiologiques ;</li>
        <li>le logiciel ;</li>
        <li>Les méthodes mathématiques, les systèmes, les plans, les découvertes et les théories scientifiques ainsi que les abstractions de pure forme qui ne résolvent pas un problème concret ou ne donnent pas une solution technique tangible, sans préjudice de la protection des applications pratiques qui les incorporeraient selon les exigences de l'article 5 ;</li>
        <li>les méthodes diagnostiques, thérapeutiques et chirurgicales pour le traitement des personnes ou des animaux ainsi que les nouvelles utilisations des médicaments.</li>
        <li>les substances naturelles, même si elles sont purifiées, synthétisées ou isolées d'une autre manière de la nature ; cette disposition ne s'applique pas aux procédés permettant d'isoler ces substances naturelles de leur environnement original</li>
      </ol>
    `
  },
  { 
    title: "Comment obtenir un brevet d'invention à Madagascar ?", 
    open: false,
    contentHTML: `
      <p>Faire une demande sous forme de formulaire (à télécharger sur notre site) accompagnée de :</p>
      <ul class="styled-list">
        <li>récépissé attestant le paiement des taxes prescrites</li>
        <li>description de l'invention (en FR)</li>
        <li>revendication(s) (en FR)</li>
        <li>planches de dessins (si c'est nécessaire)</li>
        <li>abrégé (en FR)</li>
      </ul>
    `
  },
  { 
    title: "Quels sont les droits découlant du brevet d'invention ?", 
    open: false,
    contentHTML: `
      <ul class="styled-list">
        <li><strong>Lorsque le brevet a été accordé pour un produit :</strong> Droit d'interdire aux tiers de fabriquer, d'importer, d'offrir en vente, de vendre et d'utiliser le produit</li>
        <li><strong>Lorsque le brevet a été accordé pour un procédé :</strong> Droit d'interdire aux tiers d'employer le procédé ; de fabriquer, d'importer, d'offrir en vente, de vendre et d'utiliser le produit résultant de l'emploi du procédé</li>
      </ul>
    `
  },
  { 
    title: "Comment obtenir une extension de la protection de l'invention à l'étranger ?", 
    open: false,
    contentHTML: `
      <ul class="styled-list">
        <li>Suivant le système de PCT (avec assistance de l'office si nécessaire)</li>
        <li>En déposant une demande de protection directement dans les offices de PI des pays choisis</li>
      </ul>
    `
  },
  { 
    title: "Que faire en cas de violation des droits sur un brevet d'invention ?", 
    open: false,
    contentHTML: `
      <p>Pour toute atteinte portée aux droits rattachés aux brevets (la contrefaçon de produit) est punie d'un emprisonnement de trois mois à deux ans et d'une amende de 160 000 Ariary à 6.000.000 Ariary ou l'une de ces deux peines seulement.</p>
      <p>En cas de récidive, la peine sera portée au double.</p>
    `
  },
  { 
    title: "Procédure de traitement des demandes de brevet", 
    open: false,
    contentHTML: `
      <ul class="styled-list">
        <li>Réception de la demande</li>
        <li>Examen administratif</li>
        <li>Examen de fond</li>
        <li>Délivrance de brevet ou refus</li>
        <li>Publication dans la Gazette Officielle de la Propriété Industrielle</li>
      </ul>
    `
  }
]

const faqs = ref(accordionItems)

const toggleFaq = (index: number) => {
  faqs.value[index].open = !faqs.value[index].open
}

const taxesData = [
  { nature: "a) Taxe de dépôt couvrant les deux premières années pour les brevets et les certificats d'addition", plein: "180 000", reduit: "144 000", highlight: "primary", badge: "Dépôt initial" },
  { nature: "b) Taxe pour chaque demande divisionnaire", plein: "10 000", reduit: "8 000", highlight: "" },
  { nature: "c) Taxe de revendication de priorité, par priorité revendiquée", plein: "65 000", reduit: "52 000", highlight: "" },
  { nature: "d) Taxe de longueur des revendications (par revendication, à partir de la onzième)", plein: "60 000", reduit: "48 000", highlight: "" },
  { nature: "e) Taxe additionnelle pour chaque page de la description à compter de la vingt et unième page", plein: "25 000", reduit: "20 000", highlight: "" },
  { nature: "f) Taxe de modification ou de rectification d'erreurs matérielles par page rectifiée ou remplacée", plein: "8 000", reduit: "6 400", highlight: "" },
  { isHeader: true, title: "g) Taxe de maintien en vigueur (Annuités) :" },
  { nature: "- de la 3ème à la 5ème année, par année", plein: "125 000", reduit: "100 000", highlight: "annual" },
  { nature: "- de la 6ème à la 10ème année, par année", plein: "380 000", reduit: "304 000", highlight: "annual" },
  { nature: "- de la 11ème à la 15ème année, par année", plein: "650 000", reduit: "520 000", highlight: "annual" },
  { nature: "h) Taxe pour l'extension de la protection au-delà de la 15ème année", plein: "40 000", reduit: "32 000", highlight: "" },
  { nature: "i) Taxe de maintien en vigueur de la 16ème à la 20ème année, par année", plein: "750 000", reduit: "600 000", highlight: "" },
  { nature: "j) Surtaxe pour paiement tardif d'annuité", plein: "50 000", reduit: "40 000", highlight: "penalty", badge: "Majoration de retard" },
  { nature: "k) Taxe d'inscription ou de radiation sur le registre des brevets et certificats d'addition", plein: "30 000", reduit: "24 000", highlight: "" },
  { nature: "l) Taxe pour la délivrance d'un état des versements des annuités", plein: "10 000", reduit: "8 000", highlight: "" },
  { nature: "m) Taxe pour la délivrance d'un état des inscriptions au registre", plein: "10 000", reduit: "8 000", highlight: "" },
  { nature: "n) Taxe pour la transmission d'une copie officielle du brevet ou du certificat d'addition", plein: "25 000", reduit: "20 000", highlight: "" },
  { nature: "o) Taxe pour la restauration d'un droit à agir, par dossier", plein: "65 000", reduit: "52 000", highlight: "" },
  { nature: "p) Taxe de délivrance de document de priorité", plein: "10 000", reduit: "8 000", highlight: "" },
  { nature: "q) Taxe de recherche", plein: "35 000", reduit: "28 000", highlight: "" },
  { nature: "r) Taxe supplémentaire par élément trouvé pour une recherche spéciale", plein: "5 000", reduit: "4 000", highlight: "" },
  { nature: "s) Taxe pour l'impression d'un document de brevet, par page", plein: "375", reduit: "300", highlight: "" },
  { nature: "t) Taxe de certification, par cas", plein: "4 000", reduit: "3 200", highlight: "" },
  { nature: "u) Taxe pour la délivrance d'une attestation", plein: "10 000", reduit: "8 000", highlight: "" }
]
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
      
      <!-- Présentation Section (Default) -->
      <div v-if="activeTab === 'Présentation'" class="fade-in">
        <!-- Section 1: Hero Image with Text Overlay -->
        <section class="hero-section">
          <div class="hero-image bg-windmills">
            <div class="hero-overlay-box glass-dark">
              <div class="patent-hero-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 14px; height: 14px;">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
                <span>Titre de Propriété Industrielle</span>
              </div>
              <h2>Brevet d'Invention</h2>
              <p class="hero-tagline">
                La protection de vos innovations technologiques.
              </p>
              <p class="hero-desc">
                Un brevet protège une invention offrant une nouvelle solution technique à un problème. À Madagascar, l'OMAPI délivre ces titres de propriété industrielle pour garantir l'exclusivité de votre exploitation.
              </p>
            </div>
          </div>
        </section>

        <!-- Section 2: Three Information Tabs -->
        <section class="tabs-section">
          <div class="info-tabs-container">
            <button 
              v-for="tab in infoTabs" 
              :key="tab"
              :class="['info-tab-btn', { active: activeInfoTab === tab }]"
              @click="activeInfoTab = tab"
            >
              {{ tab }}
            </button>
          </div>

          <div class="tab-content-area glass mt-20 fade-in" v-if="activeInfoTab === 'BREVET ?'">
            <h3 class="text-blue mb-20">Qu'est-ce qu'un brevet d'invention ?</h3>
            <p class="mb-15">Un brevet est un droit exclusif conféré par l’État sur une invention qui est nouvelle, implique une activité inventive et est susceptible d’application industrielle.</p>
            <p>A Madagascar, c'est l'Office Malgache de la Propriété Industrielle (OMAPI) qui délivre les brevets d'invention, conformément aux dispositions de l'ordonnance n° 89-019 du 31 juillet 1989 instituant un régime pour la protection de la propriété industrielle et les décrets d'application y subséquents (décrets n° 92-993 et n° 92-994 du 2 décembre 1992).</p>
          </div>

          <div class="tab-content-area glass mt-20 fade-in" v-else-if="activeInfoTab === 'Invention ?'">
            <h3 class="text-orange mb-20">Qu'est-ce qu'une invention ?</h3>
            <p class="mb-15">Dans le jargon des brevets, une invention est généralement définie comme étant une solution nouvelle et inventive à un problème technique.</p>
            <p>Elle peut porter sur la création d’un dispositif, d’un produit, d’une méthode ou d’un procédé entièrement nouveau, ou peut seulement consister à améliorer de manière progressive un produit ou un procédé connu.</p>
          </div>

          <div class="tab-content-area glass mt-20 fade-in" v-else-if="activeInfoTab === 'Brevetabilité'">
            <h3 class="text-teal mb-20">Conditions de Brevetabilité</h3>
            <p class="mb-20">Pour qu'une invention puisse être brevetée à Madagascar, il faut que les conditions suivantes soient remplies :</p>
            <ul class="styled-list">
              <li><strong>L'invention doit être nouvelle :</strong> elle doit comporter une caractéristique nouvelle qui ne fait pas partie du fonds de connaissances existantes dans le domaine technique considéré, autrement dit, l'invention n'a pas fait l'objet d'une divulgation où que ce soit et par quelque moyen que ce soit (écrit ou oral).</li>
              <li><strong>L'invention doit résulter d'une activité inventive :</strong> elle ne doit pas être évidente pour une personne ayant une connaissance moyenne du domaine technique considéré.</li>
              <li><strong>L'invention doit être susceptible d'application industrielle :</strong> son objet peut être réalisé et produit dans l'industrie au sens large du terme, ce qui inclut l'agriculture, la pêche, l'artisanat, etc.</li>
            </ul>
          </div>
        </section>

        <!-- Section 3: Accordion List (Orange Bars) -->
        <section class="accordion-section">
          <div class="accordion-container">
            <div 
              v-for="(faq, index) in faqs" 
              :key="index"
              class="accordion-item"
            >
              <button class="accordion-header" @click="toggleFaq(index)" :class="{ 'is-open': faq.open }">
                {{ faq.title }}
                <span class="icon">{{ faq.open ? '−' : '+' }}</span>
              </button>
              <div class="accordion-content" v-show="faq.open">
                <div v-html="faq.contentHTML" class="faq-content-inner"></div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <!-- Procédure de demande -->
      <div v-else-if="activeTab === 'Procédure de demande'" class="fade-in">
        <div class="procedure-section text-center">
          <h2 class="mb-30" style="color: var(--primary-blue);">Schéma de dépôt de brevet</h2>
          <div class="infographic-container mb-30">
            <!-- Infographic placeholder matching the image dimension ideally -->
            <div class="placeholder-infographic">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-large" style="width: 4rem; height: 4rem; margin-bottom: 15px; color: var(--secondary-blue);"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line><line x1="17" y1="9" x2="9" y2="9"></line><line x1="17" y1="17" x2="9" y2="17"></line></svg>
              <p>Schéma interactif ou infographie</p>
            </div>
          </div>
          <a href="http://www.omapi.mg/assets/procedure_br.jpg" target="_blank" class="download-btn glass-hover">
            Télécharger l'Infographie
          </a>
        </div>
      </div>

      <!-- Formulaire -->
      <div v-else-if="activeTab === 'Formulaire'" class="fade-in">
        <h2 class="text-center mb-40" style="color: var(--primary-blue);">Formulaires en matière de Brevet</h2>
        <p class="text-center mb-30 text-light-grey">Cliquez sur un document pour télécharger le formulaire de votre choix.</p>
        <div class="docs-grid">
          <a href="http://www.omapi.mg/assets/f4_demande-de-brevet-d-invention.doc" target="_blank" class="doc-card glass-hover">
            <div class="doc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 24px; height: 24px; color: var(--secondary-blue);"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg></div>
            <div class="doc-title">DEMANDE DE BREVET D'INVENTION ET CERTIFICAT D'ADDITION</div>
          </a>
          <a href="http://www.omapi.mg/assets/f7_prolongation_brevet.rtf" target="_blank" class="doc-card glass-hover">
            <div class="doc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 24px; height: 24px; color: var(--secondary-blue);"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg></div>
            <div class="doc-title">DEMANDE DE PROLONGATION D'UN BREVET D'INVENTION</div>
          </a>
          <a href="http://www.omapi.mg/assets/n_3_inscription_modification.doc" target="_blank" class="doc-card glass-hover">
            <div class="doc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 24px; height: 24px; color: var(--secondary-blue);"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg></div>
            <div class="doc-title">DEMANDE D'INSCRIPTION D'UNE MODIFICATION</div>
          </a>
          <a href="http://www.omapi.mg/assets/n_2_concession_de_licence.doc" target="_blank" class="doc-card glass-hover">
            <div class="doc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 24px; height: 24px; color: var(--secondary-blue);"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg></div>
            <div class="doc-title">DEMANDE D'INSCRIPTION D'UNE CONCESSION DE LICENCE</div>
          </a>
          <a href="http://www.omapi.mg/assets/n_2_concession_de_licence.doc" target="_blank" class="doc-card glass-hover">
            <div class="doc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 24px; height: 24px; color: var(--secondary-blue);"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg></div>
            <div class="doc-title">DEMANDE D'INSCRIPTION D'UNE CESSION</div>
          </a>
        </div>
      </div>

      <!-- PCT Section -->
      <div v-else-if="activeTab === 'PCT'" class="fade-in">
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
                <span>Système International de l'OMPI — PCT</span>
              </div>

              <h2 class="classification-title">Traité de Coopération en Matière de Brevets</h2>
              
              <p class="classification-description">
                Le <strong>PCT (Patent Cooperation Treaty)</strong> permet de solliciter la protection d'une invention par brevet simultanément dans plus de 155 pays membres, via le dépôt d'une demande internationale unique.
              </p>

              <!-- Information Grid -->
              <div class="classification-info-grid">
                <div class="classification-info-item">
                  <div class="classification-info-icon blue">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 20px; height: 20px;">
                      <circle cx="12" cy="12" r="10"></circle>
                      <line x1="2" y1="12" x2="22" y2="12"></line>
                      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                    </svg>
                  </div>
                  <div class="classification-info-text">
                    <strong>157 États contractants</strong>
                    <span>Une seule démarche formalisée pour amorcer une protection internationale globale</span>
                  </div>
                </div>

                <div class="classification-info-item">
                  <div class="classification-info-icon orange">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 20px; height: 20px;">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                    </svg>
                  </div>
                  <div class="classification-info-text">
                    <strong>Rapport de recherche internationale</strong>
                    <span>Évaluation préalable de la brevetabilité avant d'engager des frais dans chaque pays</span>
                  </div>
                </div>
              </div>

              <!-- Action Link Button -->
              <div class="classification-action-area">
                <a
                  href="https://www.wipo.int/treaties/fr/registration/pct/"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-classification-action"
                >
                  <span>Visiter le portail officiel du PCT sur l'OMPI</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="width: 16px; height: 16px;">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                    <polyline points="15 3 21 3 21 9"></polyline>
                    <line x1="10" y1="14" x2="21" y2="3"></line>
                  </svg>
                </a>
                <span class="classification-action-note">Documentation officielle, directives d'examen et textes conventionnels du PCT</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Taxes: Brevet -->
      <div v-else-if="activeTab === 'Taxes: Brevet'" class="fade-in taxes-section-container">
        <div class="taxes-header-card">
          <div class="taxes-official-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 16px; height: 16px; flex-shrink: 0;">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
            </svg>
            <span>Arrêté n° 12285/2013 — Barème Officiel OMAPI</span>
          </div>
          <h2 class="taxes-main-title">Taxes en Matière de Brevets d'Invention</h2>
          <p class="taxes-subtitle">
            Tarifs prescrits pour le dépôt, l'examen, la délivrance et le maintien en vigueur des brevets d'invention à Madagascar.
          </p>
          <div class="taxes-info-pills">
            <span class="info-pill">
              <span class="dot blue-dot"></span> <strong>Plein tarif :</strong> Sociétés & personnes morales
            </span>
            <span class="info-pill">
              <span class="dot cyan-dot"></span> <strong>Tarif réduit :</strong> Personnes physiques, PME & centres de recherche
            </span>
          </div>
        </div>

        <div class="taxes-section">
          <div class="taxes-table-card">
            <div class="taxes-table-wrapper">
              <table class="taxes-table">
                <thead>
                  <tr>
                    <th class="col-nature">NATURE DES PRESTATIONS & FORMALITÉS</th>
                    <th class="col-plein text-right">Plein tarif <span class="th-currency">(Ariary)</span></th>
                    <th class="col-reduit text-right">Tarif réduit <span class="th-currency">(Ariary)</span></th>
                  </tr>
                </thead>
                <tbody>
                  <tr 
                    v-for="(row, idx) in taxesData" 
                    :key="idx"
                    :class="{
                      'header-row': row.isHeader,
                      'row-primary-fee': row.highlight === 'primary',
                      'row-annual-tier': row.highlight === 'annual',
                      'row-penalty-fee': row.highlight === 'penalty'
                    }"
                  >
                    <td v-if="row.isHeader" colspan="3" class="header-row-cell">
                      <div class="header-row-content">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-primary" style="width: 16px; height: 16px; flex-shrink: 0;">
                          <circle cx="12" cy="12" r="10"></circle>
                          <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        <span>{{ row.title }}</span>
                      </div>
                    </td>
                    <template v-else>
                      <td class="nature-cell">
                        <div class="nature-content">
                          <span class="nature-text">{{ row.nature }}</span>
                          <span v-if="row.badge" :class="['table-badge', row.highlight === 'primary' ? 'badge-primary' : 'badge-warning']">
                            {{ row.badge }}
                          </span>
                        </div>
                      </td>
                      <td class="text-right amount-cell plein-cell">{{ row.plein }} <span class="mga-unit">Ar</span></td>
                      <td class="text-right amount-cell reduit-cell">{{ row.reduit }} <span class="mga-unit">Ar</span></td>
                    </template>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="taxes-footer-info">
            <div class="footer-info-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-blue" style="width: 16px; height: 16px; flex-shrink: 0;">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="16" x2="12" y2="12"></line>
                <line x1="12" y1="8" x2="12.01" y2="8"></line>
              </svg>
              <span>Montants officiels en Ariary (MGA) conformément à l'Arrêté interministériel n° 12285/2013.</span>
            </div>
            <a href="http://www.omapi.mg/assets/procedure_br.jpg" target="_blank" class="download-link">
              Télécharger le barème officiel officiel PDF &rarr;
            </a>
          </div>
        </div>
      </div>

    </div>

  </main>
</template>

<style scoped>
.page-container {
  min-height: 80vh;
  padding-bottom: 0px; 
}

/* Sub Navigation */
.sub-nav {
  background: var(--white);
  border-bottom: 1px solid rgba(0,0,0,0.05);
  box-shadow: 0 4px 10px rgba(0,0,0,0.02);
  margin-bottom: 40px;
}

.sub-nav-container {
  display: flex;
  justify-content: center;
  overflow-x: auto;
  gap: 20px;
  padding: 0 10px;
}

.sub-nav-container::-webkit-scrollbar { height: 4px; }
.sub-nav-container::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.1); border-radius: 4px; }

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

.tab-btn:hover { color: var(--primary-blue); background: rgba(0,0,0,0.02); }
.tab-btn.active { color: var(--primary-blue); }
.tab-btn.active::after {
  content: '';
  position: absolute;
  bottom: 0; left: 0; width: 100%; height: 3px;
  background: var(--accent-orange);
}

/* Hero Section */
.hero-section {
  margin-bottom: 40px;
}

.hero-image {
  position: relative;
  width: 100%;
  height: 440px;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 16px 40px rgba(10, 58, 106, 0.12);
  display: flex;
  justify-content: flex-end;
  align-items: stretch;
  border: 1px solid rgba(226, 232, 240, 0.8);
}

.bg-windmills {
  background-color: #0A3A6A;
  background-image: linear-gradient(
      to right,
      rgba(10, 58, 106, 0.35) 0%,
      rgba(8, 26, 48, 0.7) 42%,
      rgba(3, 14, 28, 0.94) 100%
    ),
    url('https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1600&q=85');
  background-size: cover;
  background-position: center left;
}

.hero-overlay-box {
  width: 48%;
  min-width: 380px;
  padding: 44px 48px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  z-index: 2;
}

.patent-hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(0, 136, 204, 0.22);
  color: #38bdf8;
  padding: 6px 14px;
  border-radius: 30px;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.3px;
  width: fit-content;
  margin-bottom: 16px;
  border: 1px solid rgba(56, 189, 248, 0.3);
  backdrop-filter: blur(8px);
}

.glass-dark {
  background: rgba(3, 20, 39, 0.78);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-left: 1px solid rgba(255, 255, 255, 0.12);
  color: var(--white);
}

.glass-dark h2 {
  font-size: 2rem;
  font-weight: 800;
  letter-spacing: -0.4px;
  color: #ffffff;
  margin: 0 0 10px 0;
  line-height: 1.2;
}

.hero-tagline {
  font-size: 1.05rem;
  font-weight: 600;
  color: #38bdf8;
  margin: 0 0 16px 0;
  line-height: 1.4;
}

.hero-desc {
  font-size: 0.92rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.85);
  margin: 0;
}

.mt-15 { margin-top: 15px; line-height: 1.5; }
.text-sm { font-size: 0.85rem; opacity: 0.9; line-height: 1.6; }

/* Tabs Section */
.info-tabs-container {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-bottom: 50px;
}

.info-tab-btn {
  padding: 12px 30px;
  border: 1px solid #d1d5db;
  background: var(--white);
  color: var(--text-dark);
  font-weight: 600;
  border-radius: 6px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.05);
  min-width: 150px;
}

.info-tab-btn:hover { background: #f9fafb; }
.info-tab-btn.active {
  background: #56a5ee;
  color: var(--white);
  border-color: #56a5ee;
  box-shadow: 0 4px 10px rgba(86, 165, 238, 0.3);
}

.tab-content-area {
  padding: 30px;
  border-radius: 12px;
  background: var(--white);
  box-shadow: 0 4px 15px rgba(0,0,0,0.05);
  border: 1px solid #e2e8f0;
  max-width: 900px;
  margin: 0 auto 50px auto;
  line-height: 1.6;
  color: var(--text-dark);
}

.text-blue { color: var(--primary-blue); }
.text-orange { color: var(--accent-orange); }
.text-teal { color: #00BFA5; }
.mb-15 { margin-bottom: 15px; }
.mt-20 { margin-top: 20px; }

/* Accordion Section */
.accordion-section { max-width: 900px; margin: 0 auto 50px auto; }
.accordion-container { display: flex; flex-direction: column; gap: 8px; }
.accordion-item { border-radius: 6px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.05); }

.accordion-header {
  width: 100%;
  text-align: left;
  padding: 18px 25px;
  background: #E87A5D;
  color: var(--white);
  font-weight: 600;
  font-size: 1.05rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: background 0.3s;
}

.accordion-header:hover { background: #d8694d; }
.accordion-header.is-open { background: #c7563a; }
.accordion-header .icon { font-size: 1.4rem; font-weight: 400; }

.accordion-content {
  background: var(--white);
  padding: 25px;
  border: 1px solid #e5e7eb;
  border-top: none;
  border-radius: 0 0 6px 6px;
  color: var(--text-dark);
  line-height: 1.6;
}

/* FAQ List Styles */
.faq-content-inner p { margin-bottom: 12px; }
.styled-list { list-style: none; padding-left: 0; margin-top: 10px; }
.styled-list li { position: relative; padding-left: 25px; margin-bottom: 12px; }
.styled-list li::before { 
  content: '✓'; position: absolute; left: 0; color: #E87A5D; font-weight: bold; 
}
.styled-list-numbers { padding-left: 20px; }
.styled-list-numbers li { margin-bottom: 12px; }

/* Procedure Section */
.procedure-section { padding: 40px 0; }
.infographic-container {
  display: flex; justify-content: center; margin: 0 auto;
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
.icon-large { font-size: 4rem; margin-bottom: 15px; }

.download-btn {
  display: inline-block;
  background: var(--accent-orange);
  color: white;
  padding: 15px 30px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: bold;
  box-shadow: 0 4px 15px rgba(232, 122, 93, 0.3);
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
.doc-icon { font-size: 1.5rem; margin-right: 15px; }
.doc-title { font-size: 0.9rem; font-weight: 500; line-height: 1.4; }
.text-light-grey { color: #64748b; }

/* ── PCT & Classification Section ── */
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
.mb-20 { margin-bottom: 20px; }
.mb-30 { margin-bottom: 30px; }
.mb-40 { margin-bottom: 40px; }

/* Taxes Section */
.taxes-section-container {
  padding-bottom: 20px;
}

.taxes-section {
  max-width: 1080px;
  margin: 0 auto 50px auto;
}

.taxes-header-card {
  text-align: center;
  max-width: 860px;
  margin: 0 auto 40px auto;
}

.taxes-official-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(10, 58, 106, 0.06);
  color: #0A3A6A;
  border: 1px solid rgba(10, 58, 106, 0.15);
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding: 5px 14px;
  border-radius: 20px;
  margin-bottom: 14px;
}

.taxes-main-title {
  font-size: 1.65rem;
  font-weight: 800;
  color: #0A3A6A;
  margin: 0 0 10px 0;
  letter-spacing: -0.3px;
}

.taxes-subtitle {
  font-size: 0.95rem;
  color: #64748b;
  line-height: 1.5;
  margin: 0 0 20px 0;
}

.taxes-info-pills {
  display: flex;
  justify-content: center;
  gap: 16px;
  flex-wrap: wrap;
}

.info-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 0.82rem;
  color: #475569;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}
.blue-dot { background: #0A3A6A; }
.cyan-dot { background: #0088CC; }

.taxes-table-card {
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(10, 58, 106, 0.06);
  overflow: hidden;
  border: 1px solid #e2e8f0;
}

.taxes-table-wrapper {
  overflow-x: auto;
}

.taxes-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: 0.92rem;
}

.taxes-table th {
  background: linear-gradient(135deg, #0A3A6A 0%, #0088CC 100%);
  color: #ffffff;
  padding: 18px 24px;
  font-weight: 700;
  font-size: 0.82rem;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  white-space: nowrap;
  border-bottom: 2px solid rgba(0, 136, 204, 0.4);
}

.th-currency {
  font-size: 0.74rem;
  font-weight: 500;
  opacity: 0.85;
  text-transform: none;
  margin-left: 4px;
}

.taxes-table th.col-nature { width: 62%; }
.taxes-table th.col-plein { width: 19%; text-align: right; }
.taxes-table th.col-reduit { width: 19%; text-align: right; }

.taxes-table td {
  padding: 14px 24px;
  border-bottom: 1px solid #f1f5f9;
  vertical-align: middle;
  color: #334155;
}

.nature-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.nature-text {
  line-height: 1.5;
}

.table-badge {
  font-size: 0.68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.4px;
  padding: 3px 8px;
  border-radius: 6px;
  white-space: nowrap;
}

.badge-primary {
  background: rgba(0, 136, 204, 0.1);
  color: #0088CC;
  border: 1px solid rgba(0, 136, 204, 0.25);
}

.badge-warning {
  background: rgba(242, 97, 34, 0.1);
  color: #d94e10;
  border: 1px solid rgba(242, 97, 34, 0.25);
}

.amount-cell {
  font-variant-numeric: tabular-nums;
  font-weight: 700;
  font-size: 0.95rem;
  white-space: nowrap;
}

.plein-cell {
  color: #0A3A6A;
}

.reduit-cell {
  color: #0088CC;
}

.mga-unit {
  font-size: 0.75rem;
  font-weight: 500;
  color: #94a3b8;
  margin-left: 2px;
}

.taxes-table tbody tr {
  transition: background-color 0.15s ease;
}

.taxes-table tbody tr:hover:not(.header-row) {
  background-color: rgba(0, 136, 204, 0.04);
}

.row-primary-fee {
  background-color: rgba(0, 136, 204, 0.04);
  border-left: 4px solid #0088CC;
}

.row-primary-fee td {
  font-weight: 600;
  color: #0A3A6A;
}

.header-row {
  background: #f8fafc;
}

.header-row-cell {
  padding: 16px 24px;
  border-top: 1px solid #e2e8f0;
  border-bottom: 2px solid #cbd5e1;
}

.header-row-content {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 800;
  color: #0A3A6A;
  font-size: 0.95rem;
}

.text-primary {
  color: #0A3A6A;
}

.row-annual-tier {
  background-color: rgba(10, 58, 106, 0.015);
}

.row-annual-tier .nature-text {
  padding-left: 12px;
  color: #1e293b;
}

.row-penalty-fee {
  background-color: rgba(242, 97, 34, 0.04);
  border-left: 4px solid #F26122;
}

.row-penalty-fee td {
  color: #1e293b;
}

.taxes-table tr:last-child td {
  border-bottom: none;
}

.taxes-footer-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 16px;
  padding: 0 6px;
  font-size: 0.85rem;
  color: #64748b;
}

.footer-info-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.download-link {
  color: #0088CC;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s;
}

.download-link:hover {
  color: #0A3A6A;
  text-decoration: underline;
}

@media (max-width: 768px) {
  .hero-image {
    flex-direction: column;
    height: auto;
    min-height: 500px;
  }
  .hero-overlay-box {
    width: 100%;
    border-left: none;
    border-top: 1px solid rgba(255,255,255,0.1);
    flex-grow: 1;
  }
  .info-tabs-container {
    flex-direction: column;
    align-items: stretch;
  }
  .pct-card { padding: 30px; }
}
</style>
