import { createRouter, createWebHistory } from 'vue-router'
import { watch } from 'vue'
import HomeView from '../views/HomeView.vue'
import { usePortalI18n } from '../composables/usePortalI18n'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/LoginView.vue'),
      meta: { title: 'Connexion' }
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('../views/RegisterView.vue'),
      meta: { title: 'Créer un compte' }
    },
    // ══ Standalone Welcome Page (no sidebar, own full-page layout) ══
    {
      path: '/portal/welcome',
      name: 'welcome',
      component: () => import('../views/WelcomeView.vue'),
      meta: { requiresAuth: true, title: 'Bienvenue' }
    },
    {
      path: '/portal',
      component: () => import('../components/layout/PortalLayout.vue'),
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          redirect: { name: 'dashboard' }
        },
        {
          path: 'dashboard',
          name: 'dashboard',
          component: () => import('../views/DashboardView.vue'),
          meta: { title: 'Tableau de bord' }
        },
        {
          path: 'depot',
          name: 'depot',
          component: () => import('../views/DepotMarqueView.vue'),
          meta: { hideSidebar: true, title: 'Nouveau Dépôt de Marque' }
        },
        {
          path: 'dossiers',
          name: 'dossiers',
          component: () => import('../views/MesDossiersView.vue'),
          meta: { title: 'Mes Dossiers' }
        },
        {
          path: 'dossiers/:id',
          name: 'dossier-detail',
          component: () => import('../views/DossierDetailView.vue'),
          meta: { title: 'Détails du Dossier' }
        },
        {
          path: 'statistiques',
          name: 'statistiques',
          component: () => import('../views/StatistiquesView.vue'),
          meta: { title: 'Statistiques' }
        },
        {
          path: 'messages',
          name: 'messages',
          component: () => import('../views/MessagesView.vue'),
          meta: { title: 'Messagerie' }
        },
        {
          path: 'factures',
          name: 'factures',
          component: () => import('../views/FacturesView.vue'),
          meta: { title: 'Paiements & Factures' }
        },
        {
          path: 'parametres',
          name: 'parametres',
          component: () => import('../views/SettingsView.vue'),
          meta: { title: 'Paramètres' }
        },
        {
          path: 'admin',
          name: 'admin',
          component: () => import('../views/AdminView.vue'),
          meta: { requiresAdmin: true, title: 'Administration' }
        }
      ]
    },
    {
      path: '/',
      component: () => import('../components/layout/PublicLayout.vue'),
      children: [
        {
          path: '',
          name: 'home',
          component: HomeView,
          meta: { title: 'Accueil' }
        },
        {
          path: 'marques',
          name: 'marques',
          component: () => import('../views/BrandView.vue'),
          meta: { title: 'Marques' }
        },
        {
          path: 'noms-commerciaux',
          name: 'noms-commerciaux',
          component: () => import('../views/CommercialNamesView.vue'),
          meta: { title: 'Noms Commerciaux' }
        },
        {
          path: 'brevets',
          name: 'brevets',
          component: () => import('../views/PatentView.vue'),
          meta: { title: 'Brevets d\'Invention' }
        },
        {
          path: 'modeles',
          name: 'modeles',
          component: () => import('../views/ModelsView.vue'),
          meta: { title: 'Dessins & Modèles' }
        },
        {
          path: 'droit',
          name: 'droit',
          component: () => import('../views/LawApplicationView.vue'),
          meta: { title: 'Application du Droit' }
        },
        {
          path: 'guides',
          name: 'guides',
          component: () => import('../views/GuidesView.vue'),
          meta: { title: 'Guides & Démarches' }
        },
        {
          path: 'procedures',
          name: 'procedures',
          component: () => import('../views/ProceduresView.vue'),
          meta: { title: 'Procédures' }
        },
        {
          path: 'documents',
          name: 'documents',
          component: () => import('../views/DocumentsView.vue'),
          meta: { title: 'Documents' }
        },
        {
          path: 'presentation',
          name: 'presentation',
          component: () => import('../views/PresentationView.vue'),
          meta: { title: 'Présentation de l\'OMAPI' }
        },
        {
          path: 'mandataires',
          name: 'mandataires',
          component: () => import('../views/MandatairesView.vue'),
          meta: { title: 'Mandataires Agréés' }
        },
        {
          path: 'gopi',
          name: 'gopi',
          component: () => import('../views/GopiView.vue'),
          meta: { title: 'GOPI — Gazettes Officielles' }
        }
      ]
    }
  ]
})

router.beforeEach((to, _from, next) => {
  const isAuthenticated = !!localStorage.getItem('isAuthenticated')
  const userStr = localStorage.getItem('portalUser')
  const user = userStr ? JSON.parse(userStr) : null

  if (to.meta.requiresAuth && !isAuthenticated) {
    // Not authenticated → go to login
    next({ name: 'login' })
  } else if (to.name === 'login' && isAuthenticated) {
    // Already logged in → redirect by role
    if (user && user.role === 'admin') {
      next({ name: 'admin' })
    } else {
      next({ name: 'welcome' })
    }
  } else if (
    isAuthenticated &&
    user &&
    user.role === 'admin' &&
    (to.name === 'welcome' ||
     to.name === 'dashboard' ||
     to.name === 'depot' ||
     to.name === 'dossiers' ||
     to.name === 'statistiques' ||
     to.name === 'factures' ||
     to.path === '/portal' ||
     to.path === '/portal/')
  ) {
    // Admin trying to access user-only pages → send to admin dashboard
    next({ name: 'admin' })
  } else if (to.meta.requiresAdmin && (!user || user.role !== 'admin')) {
    // Non-admin trying admin route → send to welcome
    next({ name: 'welcome' })
  } else {
    next()
  }
})

const portalRouteTitleKeys: Record<string, string> = {
  login: 'route.login',
  register: 'route.register',
  welcome: 'route.welcome',
  dashboard: 'route.dashboard',
  depot: 'route.depot',
  dossiers: 'route.dossiers',
  'dossier-detail': 'route.dossierDetail',
  statistiques: 'route.statistiques',
  messages: 'route.messages',
  factures: 'route.factures',
  parametres: 'route.parametres',
  admin: 'route.admin',
}

const updateDocumentTitle = (to: any) => {
  const { t } = usePortalI18n()
  const routeKey = to?.name ? portalRouteTitleKeys[String(to.name)] : ''
  if (routeKey) {
    document.title = `${t(routeKey)} | ${t('route.portalSuffix')}`
    return
  }
  const title = (to?.meta?.title as string) || ''
  if (title) {
    document.title = `${title} | OMAPI — Portail E-Branding`
  } else {
    document.title = 'OMAPI — Office Malgache de la Propriété Industrielle | Portail E-Branding'
  }
}

router.afterEach((to) => {
  updateDocumentTitle(to)
})

const { lang } = usePortalI18n()
watch(lang, () => {
  updateDocumentTitle(router.currentRoute.value)
})

export default router
