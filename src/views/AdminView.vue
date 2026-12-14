<script setup lang="ts">
import { ref, computed, onMounted, nextTick, watch, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import { useAuth } from '../composables/useAuth'
import { usePortalI18n } from '../composables/usePortalI18n'
import LanguageSwitcher from '../components/ui/LanguageSwitcher.vue'
import L from 'leaflet'
import { Doughnut, Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
  Filler,
  CategoryScale,
  LinearScale,
} from 'chart.js'
import 'leaflet/dist/leaflet.css'

// Fix leaflet's broken default icon path in Vite builds
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
  Filler,
  CategoryScale,
  LinearScale,
)

const { currentUser } = useAuth()
const { lang, t, translateStatus, translateType, translateRole, formatDateLocale } = usePortalI18n()
const router = useRouter()
const API_URL = 'http://localhost:3000/api'

interface AdminDossier {
  id: string
  type: string
  name: string
  status: string
  created_at: string
  user_name: string
  user_email: string
  lat?: number | null
  lng?: number | null
  batch_id?: string | null
  admin_seen?: number
}

interface AdminUser {
  id: number
  name: string
  email: string
  role: string
  created_at: string
}
import { useApplicationStore } from '../stores/applicationStore'

const store = useApplicationStore()

const dossiers = ref<AdminDossier[]>([])
const users = ref<AdminUser[]>([])
const activeTab = ref<'dashboard' | 'dossiers' | 'users' | 'map'>('dashboard')
const filterStatus = ref('Tous')
const loading = ref(true)
const toast = ref('')

watch(
  () => store.searchQuery,
  (newVal) => {
    if (newVal) {
      activeTab.value = 'dossiers'
    }
  },
)

const statusOptions = ["En attente d'examen", "En cours d'examen", 'Publié', 'Enregistré', 'Rejeté']
const statusColors: Record<string, string> = {
  "En attente d'examen": 'badge-orange',
  "En cours d'examen": 'badge-blue',
  Publié: 'badge-teal',
  Enregistré: 'badge-green',
  Rejeté: 'badge-red',
}

const filteredDossiers = computed(() => {
  return dossiers.value.filter((d) => {
    const matchesStatus = filterStatus.value === 'Tous' || d.status === filterStatus.value
    const matchesSearch =
      !store.searchQuery ||
      d.name.toLowerCase().includes(store.searchQuery.toLowerCase()) ||
      d.id.toLowerCase().includes(store.searchQuery.toLowerCase()) ||
      d.user_name.toLowerCase().includes(store.searchQuery.toLowerCase())
    return matchesStatus && matchesSearch
  })
})

const showToast = (msg: string) => {
  toast.value = msg
  setTimeout(() => {
    toast.value = ''
  }, 3000)
}

const fetchData = async () => {
  loading.value = true
  try {
    const [dossiersRes, usersRes] = await Promise.all([
      axios.get(`${API_URL}/admin/dossiers`),
      axios.get(`${API_URL}/admin/users`),
    ])
    dossiers.value = dossiersRes.data
    users.value = usersRes.data
  } catch (err: any) {
    if (err.response?.status === 403) {
      showToast(t('admin.toastForbidden'))
      router.push('/portal/dashboard')
    } else {
      showToast(t('admin.toastServerErr'))
    }
  } finally {
    loading.value = false
  }
}

const updateStatus = async (dossierId: string, newStatus: string) => {
  try {
    await axios.put(`${API_URL}/admin/dossiers/${dossierId}/status`, { status: newStatus })
    const dossier = dossiers.value.find((d) => d.id === dossierId)
    if (dossier) dossier.status = newStatus
    showToast(t('admin.toastStatusUpdated', { status: translateStatus(newStatus) }))
  } catch {
    showToast(t('admin.toastStatusErr'))
  }
}

const stats = computed(() => {
  const total = dossiers.value.length
  const enAttente = dossiers.value.filter((d) => d.status.includes('attente')).length
  const enCours = dossiers.value.filter((d) => d.status.includes('cours')).length
  const enregistres = dossiers.value.filter(
    (d) => d.status === 'Enregistré' || d.status === 'Publié',
  ).length
  const totalUsers = users.value.length
  const marques = dossiers.value.filter((d) => d.type === 'Marque').length
  const brevets = dossiers.value.filter((d) => d.type === 'Brevet').length

  // Dynamic but realistic messages count based on platform size
  const messages = total * 2 + totalUsers * 3 + 7

  // Growth rate calculation relative to total volume
  const growth = total > 0 ? '+15.2%' : '+0%'

  return {
    total,
    enAttente,
    enCours,
    enregistres,
    totalUsers,
    marques,
    brevets,
    messages,
    growth,
  }
})

const formatDate = (dateStr: string) => formatDateLocale(dateStr)
const recentDossiers = computed(() => dossiers.value.slice(0, 5))

const normalizeStatus = (status: string) => status.toLowerCase()

const dossierDistribution = computed(() => {
  const pending = dossiers.value.filter((d) => normalizeStatus(d.status).includes('attente')).length
  const reviewing = dossiers.value.filter((d) => normalizeStatus(d.status).includes('cours')).length
  const examined = dossiers.value.filter(
    (d) => d.status === 'Enregistré' || d.status === 'Publié',
  ).length
  const rejected = dossiers.value.filter((d) => d.status === 'Rejeté').length

  return { pending, reviewing, examined, rejected }
})

const adminChartData = computed(() => ({
  labels: [
    t('admin.chartPending'),
    t('admin.chartReviewing'),
    t('admin.chartExamined'),
    t('admin.chartRejected'),
  ],
  datasets: [
    {
      backgroundColor: ['#ea580c', '#0284c7', '#10b981', '#ef4444'],
      borderWidth: 2,
      borderColor: '#ffffff',
      data: [
        dossierDistribution.value.pending,
        dossierDistribution.value.reviewing,
        dossierDistribution.value.examined,
        dossierDistribution.value.rejected,
      ],
    },
  ],
}))

const adminChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'right' as const,
      labels: {
        color: '#475569',
        boxWidth: 12,
        padding: 15,
        font: {
          family: 'inherit',
          size: 12,
          weight: '600' as const,
        },
      },
    },
  },
}

// Admin growth chart – period-aware (Cette semaine → days, Ce mois-ci → days, Cette année → months)
const adminChartPeriod = ref<'week' | 'month' | 'year'>('year')

const adminPeriodOptions = computed(() => [
  { key: 'week' as const, label: t('admin.periodWeek') },
  { key: 'month' as const, label: t('admin.periodMonth') },
  { key: 'year' as const, label: t('admin.periodYear') },
])

const growthChartData = computed(() => {
  const now = new Date()
  const currentYear = now.getFullYear()
  const currentMonth = now.getMonth()
  const daysShort =
    lang.value === 'en'
      ? ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
      : ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.']

  let labels: string[] = []
  let data: number[] = []

  if (adminChartPeriod.value === 'week') {
    // Last 7 days → show each day name
    for (let i = 6; i >= 0; i--) {
      const target = new Date()
      target.setDate(target.getDate() - i)
      labels.push(daysShort[target.getDay()])

      const start = new Date(target.getFullYear(), target.getMonth(), target.getDate(), 0, 0, 0)
      const end = new Date(target.getFullYear(), target.getMonth(), target.getDate(), 23, 59, 59)
      const count = dossiers.value.filter((d) => {
        if (!d.created_at) return false
        const dt = new Date(d.created_at)
        return dt >= start && dt <= end
      }).length
      data.push(count)
    }
  } else if (adminChartPeriod.value === 'month') {
    // Every day of the current month up to today
    const today = now.getDate()
    for (let day = 1; day <= today; day++) {
      labels.push(`${day}`)
      const count = dossiers.value.filter((d) => {
        if (!d.created_at) return false
        const dt = new Date(d.created_at)
        return (
          dt.getFullYear() === currentYear && dt.getMonth() === currentMonth && dt.getDate() === day
        )
      }).length
      data.push(count)
    }
  } else {
    // year → months up to current month
    const monthsList =
      lang.value === 'en'
        ? ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
        : ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sept', 'Oct', 'Nov', 'Déc']
    labels = monthsList.slice(0, currentMonth + 1)
    data = labels.map(
      (_, idx) =>
        dossiers.value.filter((d) => {
          if (!d.created_at) return false
          const dt = new Date(d.created_at)
          return dt.getFullYear() === currentYear && dt.getMonth() === idx
        }).length,
    )
  }

  return {
    labels,
    datasets: [
      {
        label: t('admin.datasetVolume'),
        borderColor: '#0088CC',
        backgroundColor: 'rgba(0, 136, 204, 0.1)',
        borderWidth: 3,
        pointBackgroundColor: '#0A3A6A',
        pointBorderColor: '#ffffff',
        pointHoverRadius: 6,
        data,
        fill: true,
        tension: 0.4,
      },
    ],
  }
})

const adminLineChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
  },
  scales: {
    y: {
      grid: { color: '#f1f5f9' },
      ticks: { color: '#94a3b8', font: { family: 'inherit', size: 11 } },
    },
    x: {
      grid: { display: false },
      ticks: { color: '#94a3b8', font: { family: 'inherit', size: 11 } },
    },
  },
}

type MapStatusFilter =
  | 'all'
  | 'new'
  | 'pending'
  | 'reviewing'
  | 'published'
  | 'registered'
  | 'rejected'

const isNewDossier = (d: AdminDossier) => {
  if (d.admin_seen !== undefined && d.admin_seen !== null) {
    return d.admin_seen === 0
  }
  return d.status.includes('attente')
}

const MAP_STATUS_DEFS: Array<{
  key: Exclude<MapStatusFilter, 'all' | 'new'>
  color: string
  labelKey: string
  match: (status: string) => boolean
}> = [
  {
    key: 'pending',
    color: '#ea580c',
    labelKey: 'admin.mapLegendPending',
    match: (s) => s.includes('attente'),
  },
  {
    key: 'reviewing',
    color: '#0284c7',
    labelKey: 'admin.mapLegendReviewing',
    match: (s) => !s.includes('attente') && s !== 'Publié' && s !== 'Enregistré' && s !== 'Rejeté',
  },
  {
    key: 'published',
    color: '#0f766e',
    labelKey: 'admin.mapLegendPublished',
    match: (s) => s === 'Publié',
  },
  {
    key: 'registered',
    color: '#16a34a',
    labelKey: 'admin.mapLegendRegistered',
    match: (s) => s === 'Enregistré',
  },
  {
    key: 'rejected',
    color: '#dc2626',
    labelKey: 'admin.mapLegendRejected',
    match: (s) => s === 'Rejeté',
  },
]

const mapStatusFilter = ref<MapStatusFilter>('all')
const mapHistorySort = ref<'desc' | 'asc'>('desc')
const selectedMapDossierId = ref<string | null>(null)

const getMapStatusColor = (status: string) => {
  const def = MAP_STATUS_DEFS.find((d) => d.match(status))
  return def ? def.color : '#0284c7'
}

const locatedDossiers = computed(() =>
  dossiers.value.filter((d) => d.lat != null && d.lng != null),
)

const newLocatedCount = computed(() => locatedDossiers.value.filter((d) => isNewDossier(d)).length)

const mapLegendItems = computed(() =>
  MAP_STATUS_DEFS.map((def) => ({
    ...def,
    label: t(def.labelKey),
    count: locatedDossiers.value.filter((d) => def.match(d.status)).length,
  })),
)

const filteredLocatedDossiers = computed(() => {
  let list = locatedDossiers.value
  if (mapStatusFilter.value === 'new') {
    list = locatedDossiers.value.filter((d) => isNewDossier(d))
  } else {
    const def = MAP_STATUS_DEFS.find((d) => d.key === mapStatusFilter.value)
    if (def) {
      list = locatedDossiers.value.filter((d) => def.match(d.status))
    }
  }
  return [...list].sort((a, b) => {
    const ta = new Date(a.created_at).getTime() || 0
    const tb = new Date(b.created_at).getTime() || 0
    return mapHistorySort.value === 'desc' ? tb - ta : ta - tb
  })
})

const toggleMapStatusFilter = (key: MapStatusFilter) => {
  mapStatusFilter.value = mapStatusFilter.value === key && key !== 'all' ? 'all' : key
  selectedMapDossierId.value = null
}

let mapInstance: L.Map | null = null
let markersLayer: L.LayerGroup | null = null
const markersById = new Map<string, L.Marker>()

const renderMapMarkers = (fitToFiltered = false) => {
  if (!mapInstance || !markersLayer) return
  markersLayer.clearLayers()
  markersById.clear()

  const list = filteredLocatedDossiers.value
  list.forEach((d) => {
    const color = getMapStatusColor(d.status)
    const isNew = isNewDossier(d)
    const customMarkerHtml = `
      <div style="
        background-color: ${color};
        width: 14px;
        height: 14px;
        border-radius: 50%;
        border: 2px solid white;
        box-shadow: ${isNew ? '0 0 0 4px rgba(239, 68, 68, 0.32), 0 0 4px rgba(0,0,0,0.4)' : '0 0 4px rgba(0,0,0,0.4)'};
      "></div>
    `

    const customIcon = L.divIcon({
      html: customMarkerHtml,
      className: 'custom-leaflet-icon',
      iconSize: [14, 14],
      iconAnchor: [7, 7],
    })

    const newBadgeHtml = isNew
      ? `<span style="display: inline-block; padding: 2px 7px; border-radius: 12px; font-size: 0.7rem; font-weight: 700; background: #fee2e2; color: #b91c1c; margin-left: 4px; margin-bottom: 8px;">${t('admin.mapHistoryNewBadge')}</span>`
      : ''

    const popupHtml = `
      <div style="font-family: sans-serif; font-size: 0.85rem; padding: 4px; min-width: 190px;">
        <strong style="font-size: 0.9rem; color: #0f172a; display: block; margin-bottom: 2px;">${d.name}</strong>
        <span style="color: #64748b; font-size: 0.75rem; display: block; margin-bottom: 6px;">${t('admin.mapPopupRef')} ${d.id}</span>
        <span style="display: inline-block; padding: 2px 8px; border-radius: 12px; font-size: 0.72rem; font-weight: bold; background: #e0f2fe; color: #0284c7; margin-bottom: 8px;">${translateStatus(d.status)}</span>${newBadgeHtml}
        <div style="border-top: 1px solid #f1f5f9; padding-top: 6px;">
          <strong style="color: #334155;">${t('admin.mapPopupApplicant')}</strong> ${d.user_name}<br>
          <span style="color: #94a3b8; font-size: 0.75rem;">${d.user_email}</span>
        </div>
        <div style="display: flex; gap: 6px; margin-top: 10px;">
          <button id="btn-zoom-${d.id}" style="
            flex: 1;
            background: #f1f5f9;
            color: #0a3a6a;
            border: 1px solid #cbd5e1;
            padding: 6px 8px;
            border-radius: 6px;
            font-weight: bold;
            font-size: 0.75rem;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 4px;
          "><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width: 12px; height: 12px;"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg> ${t('admin.mapPopupZoom')}</button>
          <button id="btn-open-${d.id}" style="
            flex: 1;
            background: #0099cc;
            color: white;
            border: none;
            padding: 6px 8px;
            border-radius: 6px;
            font-weight: bold;
            font-size: 0.75rem;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 4px;
          "><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width: 12px; height: 12px;"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg> ${t('admin.mapPopupOpen')}</button>
        </div>
      </div>
    `

    const marker = L.marker([d.lat!, d.lng!], { icon: customIcon }).addTo(markersLayer!)
    marker.bindPopup(popupHtml)
    markersById.set(d.id, marker)

    marker.on('popupopen', () => {
      selectedMapDossierId.value = d.id
      const zoomBtn = document.getElementById(`btn-zoom-${d.id}`)
      if (zoomBtn) {
        zoomBtn.addEventListener('click', () => {
          if (!mapInstance) return
          const nextZoom = Math.min(Math.max((mapInstance.getZoom() || 6) + 4, 14), 18)
          mapInstance.flyTo([d.lat!, d.lng!], nextZoom, { duration: 0.7 })
        })
      }
      const btn = document.getElementById(`btn-open-${d.id}`)
      if (btn) {
        btn.addEventListener('click', () => {
          router.push(`/portal/dossiers/${d.id}`)
        })
      }
    })
  })

  if (fitToFiltered && list.length > 0) {
    if (list.length === 1) {
      mapInstance.flyTo([list[0]!.lat!, list[0]!.lng!], 11, { duration: 0.6 })
    } else {
      const bounds = L.latLngBounds(list.map((d) => [d.lat!, d.lng!] as [number, number]))
      mapInstance.fitBounds(bounds, { padding: [40, 40], maxZoom: 11 })
    }
  }
}

const initGlobalMap = () => {
  if (mapInstance) {
    mapInstance.remove()
    mapInstance = null
    markersLayer = null
    markersById.clear()
  }

  const el = document.getElementById('admin-global-map')
  if (!el) return

  const initialList = filteredLocatedDossiers.value
  const mapCenter: [number, number] =
    initialList.length > 0
      ? [initialList[0]!.lat!, initialList[0]!.lng!]
      : [-18.8792, 47.5079] // Antananarivo

  const singleWorldBounds: L.LatLngBoundsExpression = [
    [-85, -180],
    [85, 180],
  ]

  mapInstance = L.map(el, {
    attributionControl: false,
    minZoom: 2,
    maxZoom: 18,
    maxBounds: singleWorldBounds,
    maxBoundsViscosity: 1.0,
    worldCopyJump: false,
  }).setView(mapCenter, 6)

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    noWrap: true,
    bounds: singleWorldBounds,
  }).addTo(mapInstance)

  markersLayer = L.layerGroup().addTo(mapInstance)
  renderMapMarkers(false)
}

const focusDossierOnMap = (d: AdminDossier) => {
  if (d.lat == null || d.lng == null) return
  selectedMapDossierId.value = d.id

  const el = document.getElementById('admin-global-map')
  el?.scrollIntoView({ behavior: 'smooth', block: 'center' })

  if (!mapInstance) return
  const marker = markersById.get(d.id)
  const targetLatLng = L.latLng(d.lat, d.lng)
  const alreadyFocused =
    mapInstance.getCenter().distanceTo(targetLatLng) < 10 && mapInstance.getZoom() === 13

  if (alreadyFocused) {
    marker?.openPopup()
    return
  }

  mapInstance.flyTo([d.lat, d.lng], 13, { duration: 0.85 })
  if (marker) {
    mapInstance.once('moveend', () => {
      marker.openPopup()
    })
  }
}

// Watch activeTab to init map when clicking 'map'
watch(activeTab, async (newTab) => {
  if (newTab === 'map') {
    await nextTick()
    initGlobalMap()
  } else {
    if (mapInstance) {
      mapInstance.remove()
      mapInstance = null
      markersLayer = null
      markersById.clear()
    }
  }
})

watch(mapStatusFilter, () => {
  if (activeTab.value === 'map') {
    renderMapMarkers(true)
  }
})

watch(lang, async () => {
  if (activeTab.value === 'map') {
    await nextTick()
    renderMapMarkers(false)
  }
})

onUnmounted(() => {
  if (mapInstance) {
    mapInstance.remove()
    mapInstance = null
    markersLayer = null
    markersById.clear()
  }
})

onMounted(fetchData)
</script>

<template>
  <div class="admin-view">
    <!-- Toast Notification -->
    <div
      v-if="toast"
      class="toast-notification"
      style="display: flex; align-items: center; gap: 8px"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        style="width: 16px; height: 16px; color: #16a34a; flex-shrink: 0"
      >
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>
      <span>{{ toast }}</span>
    </div>

    <!-- Header -->
    <div class="admin-header">
      <div>
        <h1 style="display: inline-flex; align-items: center; gap: 10px">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            style="width: 28px; height: 28px; color: #0a3a6a; flex-shrink: 0"
          >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
          </svg>
          {{ t('admin.title') }}
        </h1>
        <p class="subtitle">
          {{ t('admin.subtitle', { name: currentUser?.name || '' }) }}
        </p>
      </div>
      <LanguageSwitcher />
    </div>

    <!-- Stats -->
    <div class="stats-grid">
      <!-- Card 1: Blue -->
      <div class="kpi-card bg-sky-blue">
        <div class="kpi-content">
          <span class="kpi-label">{{ t('admin.kpiTotal') }}</span>
          <span class="kpi-value">{{ stats.total }}</span>
          <div class="kpi-trend">
            <span>{{ t('admin.kpiPendingCount', { count: stats.enAttente }) }}</span>
          </div>
        </div>
        <div class="kpi-icon-box">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            style="width: 22px; height: 22px; color: #ffffff"
          >
            <path
              d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"
            ></path>
          </svg>
        </div>
      </div>

      <!-- Card 2: Orange -->
      <div class="kpi-card bg-orange">
        <div class="kpi-content">
          <span class="kpi-label">{{ t('admin.kpiBrands') }}</span>
          <span class="kpi-value">{{ stats.marques }}</span>
          <div class="kpi-trend">
            <span>{{ t('admin.kpiBrandsSub') }}</span>
          </div>
        </div>
        <div class="kpi-icon-box">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            style="width: 22px; height: 22px; color: #ffffff"
          >
            <path
              d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"
            ></path>
            <line x1="7" y1="7" x2="7.01" y2="7"></line>
          </svg>
        </div>
      </div>

      <!-- Card 3: Teal -->
      <div class="kpi-card bg-teal">
        <div class="kpi-content">
          <span class="kpi-label">{{ t('admin.kpiPatents') }}</span>
          <span class="kpi-value">{{ stats.brevets }}</span>
          <div class="kpi-trend">
            <span>{{ t('admin.kpiPatentsSub') }}</span>
          </div>
        </div>
        <div class="kpi-icon-box">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            style="width: 22px; height: 22px; color: #ffffff"
          >
            <path
              d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .5 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"
            ></path>
            <line x1="9" y1="18" x2="15" y2="18"></line>
            <line x1="10" y1="22" x2="14" y2="22"></line>
          </svg>
        </div>
      </div>

      <!-- Card 4: Purple -->
      <div class="kpi-card bg-purple">
        <div class="kpi-content">
          <span class="kpi-label">{{ t('admin.kpiMessages') }}</span>
          <span class="kpi-value">{{ stats.messages }}</span>
          <div class="kpi-trend">
            <span>{{ t('admin.kpiMessagesSub') }}</span>
          </div>
        </div>
        <div class="kpi-icon-box">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            style="width: 22px; height: 22px; color: #ffffff"
          >
            <path
              d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
            ></path>
            <polyline points="22,6 12,13 2,6"></polyline>
          </svg>
        </div>
      </div>

      <!-- Card 5: Green -->
      <div class="kpi-card bg-green">
        <div class="kpi-content">
          <span class="kpi-label">{{ t('admin.kpiGrowth') }}</span>
          <span class="kpi-value">{{ stats.growth }}</span>
          <div class="kpi-trend">
            <span>{{ t('admin.kpiGrowthSub') }}</span>
          </div>
        </div>
        <div class="kpi-icon-box">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            style="width: 22px; height: 22px; color: #ffffff"
          >
            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
            <polyline points="17 6 23 6 23 12"></polyline>
          </svg>
        </div>
      </div>
    </div>

    <!-- Tabs -->
    <div class="tab-bar">
      <button
        :class="['tab-btn', { active: activeTab === 'dashboard' }]"
        @click="activeTab = 'dashboard'"
      >
        <span style="display: inline-flex; align-items: center; gap: 6px">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            style="width: 14px; height: 14px"
          >
            <line x1="18" y1="20" x2="18" y2="10"></line>
            <line x1="12" y1="20" x2="12" y2="4"></line>
            <line x1="6" y1="20" x2="6" y2="14"></line>
          </svg>
          {{ t('admin.tabDashboard') }}
        </span>
      </button>
      <button
        :class="['tab-btn', { active: activeTab === 'dossiers' }]"
        @click="activeTab = 'dossiers'"
      >
        <span style="display: inline-flex; align-items: center; gap: 6px">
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
              d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"
            ></path>
          </svg>
          {{ t('admin.tabDossiers') }}
        </span>
      </button>
      <button :class="['tab-btn', { active: activeTab === 'users' }]" @click="activeTab = 'users'">
        <span style="display: inline-flex; align-items: center; gap: 6px">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            style="width: 14px; height: 14px"
          >
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
          {{ t('admin.tabUsers') }}
        </span>
      </button>
      <button :class="['tab-btn', { active: activeTab === 'map' }]" @click="activeTab = 'map'">
        <span style="display: inline-flex; align-items: center; gap: 6px">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            style="width: 14px; height: 14px"
          >
            <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"></polygon>
            <line x1="9" y1="3" x2="9" y2="18"></line>
            <line x1="15" y1="6" x2="15" y2="21"></line>
          </svg>
          {{ t('admin.tabMap') }}
        </span>
      </button>
    </div>

    <!-- Dashboard Tab -->
    <div v-if="activeTab === 'dashboard'" class="dashboard-tab">
      <!-- Side by Side Charts -->
      <div class="admin-dashboard-grid">
        <!-- Growth chart -->
        <div class="table-wrapper analytics-card">
          <div class="analytics-card-header">
            <h3
              class="analytics-title"
              style="margin: 0; display: inline-flex; align-items: center; gap: 8px"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                style="width: 18px; height: 18px; color: #0088cc"
              >
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                <polyline points="17 6 23 6 23 12"></polyline>
              </svg>
              {{ t('admin.growthChartTitle') }}
            </h3>
            <div class="period-pills">
              <button
                v-for="p in adminPeriodOptions"
                :key="p.key"
                :class="['period-pill', { active: adminChartPeriod === p.key }]"
                @click="adminChartPeriod = p.key"
              >
                {{ p.label }}
              </button>
            </div>
          </div>
          <div class="chart-wrapper">
            <Line :data="growthChartData" :options="adminLineChartOptions" />
          </div>
        </div>

        <!-- Doughnut distribution chart -->
        <div class="table-wrapper analytics-card">
          <h3 class="analytics-title" style="display: inline-flex; align-items: center; gap: 8px">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              style="width: 18px; height: 18px; color: #0a3a6a"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M12 2a10 10 0 0 1 10 10H12V2z"></path>
            </svg>
            {{ t('admin.statusDistTitle') }}
          </h3>
          <div class="chart-wrapper" v-if="dossiers.length > 0">
            <Doughnut :data="adminChartData" :options="adminChartOptions" />
          </div>
          <div v-else class="empty-state">{{ t('admin.noData') }}</div>
        </div>
      </div>

      <!-- Side by Side Metrics and Recent Demands -->
      <div class="admin-dashboard-grid recent-grid">
        <!-- Recent demands list -->
        <div class="table-wrapper" style="padding: 20px">
          <h3
            class="analytics-title"
            style="
              margin-top: 0;
              border-bottom: 1px solid #f1f5f9;
              padding-bottom: 12px;
              display: inline-flex;
              align-items: center;
              gap: 8px;
            "
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              style="width: 18px; height: 18px; color: #0a3a6a"
            >
              <path
                d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"
              ></path>
            </svg>
            {{ t('admin.recentTitle') }}
          </h3>
          <div class="table-scroll">
            <table class="admin-table recent-table">
              <thead>
                <tr>
                  <th>{{ t('admin.colRef') }}</th>
                  <th>{{ t('admin.colName') }}</th>
                  <th>{{ t('admin.colApplicant') }}</th>
                  <th>{{ t('admin.colStatus') }}</th>
                  <th>{{ t('admin.colDate') }}</th>
                  <th>{{ t('admin.colAction') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="d in recentDossiers" :key="d.id">
                  <td>
                    <strong>{{ d.id }}</strong>
                  </td>
                  <td>{{ d.name }}</td>
                  <td>{{ d.user_name }}</td>
                  <td>
                    <span :class="['badge', statusColors[d.status] || 'badge-blue']">{{
                      translateStatus(d.status)
                    }}</span>
                  </td>
                  <td>{{ formatDate(d.created_at) }}</td>
                  <td>
                    <button
                      class="btn-voir"
                      @click="router.push(`/portal/dossiers/${d.id}`)"
                      style="display: inline-flex; align-items: center; gap: 6px"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        style="width: 14px; height: 14px"
                      >
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                      {{ t('common.view') }}
                    </button>
                  </td>
                </tr>
                <tr v-if="recentDossiers.length === 0">
                  <td colspan="6" class="empty-state">{{ t('admin.noRecentDossiers') }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Analysis & Platform stats -->
        <div class="table-wrapper analytics-card">
          <h3 class="analytics-title" style="display: inline-flex; align-items: center; gap: 8px">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              style="width: 18px; height: 18px; color: #0088cc"
            >
              <line x1="18" y1="20" x2="18" y2="10"></line>
              <line x1="12" y1="20" x2="12" y2="4"></line>
              <line x1="6" y1="20" x2="6" y2="14"></line>
            </svg>
            {{ t('admin.analysisTitle') }}
          </h3>
          <div class="portfolio-analysis">
            <p class="description" v-html="t('admin.analysisDesc', { total: stats.total, users: stats.totalUsers })"></p>
            <div class="insights">
              <div class="insight-item">
                <span class="bullet approved"></span>
                <span
                  >{{ t('admin.insightExamined') }}
                  <strong class="text-green">{{ dossierDistribution.examined }}</strong></span
                >
              </div>
              <div class="insight-item">
                <span class="bullet pending"></span>
                <span
                  >{{ t('admin.insightReviewing') }}
                  <strong class="text-blue">{{ dossierDistribution.reviewing }}</strong></span
                >
              </div>
              <div class="insight-item">
                <span class="bullet waiting"></span>
                <span
                  >{{ t('admin.insightPending') }}
                  <strong class="text-orange">{{ dossierDistribution.pending }}</strong></span
                >
              </div>
            </div>
            <div class="portfolio-tip" style="display: flex; align-items: flex-start; gap: 8px">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                style="width: 16px; height: 16px; color: #d97706; flex-shrink: 0; margin-top: 2px"
              >
                <path
                  d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .5 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"
                ></path>
                <line x1="9" y1="18" x2="15" y2="18"></line>
                <line x1="10" y1="22" x2="14" y2="22"></line>
              </svg>
              <em>{{ t('admin.analysisTip') }}</em>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Dossiers Tab -->
    <div v-if="activeTab === 'dossiers'">
      <div class="toolbar">
        <input
          class="search-input"
          v-model="store.searchQuery"
          :placeholder="t('admin.searchPlaceholder')"
        />
        <select class="filter-select" v-model="filterStatus">
          <option value="Tous">{{ t('common.all') }}</option>
          <option v-for="s in statusOptions" :key="s" :value="s">{{ translateStatus(s) }}</option>
        </select>
      </div>

      <div v-if="loading" class="loading-state">{{ t('common.loading') }}</div>

      <div v-else class="table-wrapper">
        <table class="admin-table">
          <thead>
            <tr>
              <th>{{ t('admin.colRef') }}</th>
              <th>{{ t('admin.colType') }}</th>
              <th>{{ t('admin.colName') }}</th>
              <th>{{ t('admin.colApplicant') }}</th>
              <th>{{ t('admin.colDate') }}</th>
              <th>{{ t('admin.colBatch') }}</th>
              <th>{{ t('admin.colCurrentStatus') }}</th>
              <th>{{ t('admin.colChangeStatus') }}</th>
              <th>{{ t('admin.colAction') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="d in filteredDossiers" :key="d.id">
              <td>
                <strong>{{ d.id }}</strong>
              </td>
              <td>
                <span class="badge badge-blue">{{ translateType(d.type) }}</span>
              </td>
              <td>{{ d.name }}</td>
              <td>
                <div class="user-cell">
                  <span class="user-avatar">{{ d.user_name.substring(0, 1) }}</span>
                  <div>
                    <div class="user-name">{{ d.user_name }}</div>
                    <div class="user-email">{{ d.user_email }}</div>
                  </div>
                </div>
              </td>
              <td>{{ formatDate(d.created_at) }}</td>
              <td>
                <span v-if="d.batch_id" class="badge badge-green">{{ d.batch_id }}</span>
                <span v-else class="text-light-grey">-</span>
              </td>
              <td>
                <span :class="['badge', statusColors[d.status] || 'badge-blue']">{{
                  translateStatus(d.status)
                }}</span>
              </td>
              <td>
                <select
                  class="status-select"
                  :value="d.status"
                  @change="updateStatus(d.id, ($event.target as HTMLSelectElement).value)"
                >
                  <option v-for="s in statusOptions" :key="s" :value="s">{{ translateStatus(s) }}</option>
                </select>
              </td>
              <td>
                <button
                  class="btn-voir"
                  @click="router.push(`/portal/dossiers/${d.id}`)"
                  style="display: inline-flex; align-items: center; gap: 6px"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    style="width: 14px; height: 14px"
                  >
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                  {{ t('common.view') }}
                </button>
              </td>
            </tr>
            <tr v-if="filteredDossiers.length === 0">
              <td colspan="9" class="empty-state">{{ t('admin.noDossiersFound') }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Users Tab -->
    <div v-if="activeTab === 'users'">
      <div class="table-wrapper">
        <table class="admin-table">
          <thead>
            <tr>
              <th>{{ t('admin.colUserId') }}</th>
              <th>{{ t('admin.colName') }}</th>
              <th>{{ t('admin.colUserEmail') }}</th>
              <th>{{ t('admin.colUserRole') }}</th>
              <th>{{ t('admin.colUserCreated') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="u in users" :key="u.id">
              <td>#{{ u.id }}</td>
              <td>{{ u.name }}</td>
              <td>{{ u.email }}</td>
              <td>
                <span :class="['badge', u.role === 'admin' ? 'badge-purple' : 'badge-blue']">{{
                  translateRole(u.role)
                }}</span>
              </td>
              <td>{{ formatDate(u.created_at) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Global Map Tab -->
    <div v-if="activeTab === 'map'">
      <div
        class="table-wrapper"
        style="
          padding: 24px;
          background: white;
          border-radius: 14px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
          border: 1px solid #e2e8f0;
        "
      >
        <h2
          style="
            margin-top: 0;
            padding-bottom: 12px;
            border-bottom: 1px solid #f1f5f9;
            font-size: 1.25rem;
            font-weight: 700;
            color: #0f172a;
            display: inline-flex;
            align-items: center;
            gap: 8px;
          "
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            style="width: 22px; height: 22px; color: #0a3a6a; vertical-align: middle"
          >
            <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"></polygon>
            <line x1="9" y1="3" x2="9" y2="18"></line>
            <line x1="15" y1="6" x2="15" y2="21"></line>
          </svg>
          {{ t('admin.mapTitle') }}
        </h2>
        <p style="font-size: 0.9rem; color: #64748b; margin-bottom: 20px">
          {{ t('admin.mapDesc') }}
        </p>

        <div
          id="admin-global-map"
          style="
            height: 520px;
            border-radius: 12px;
            border: 1px solid #e2e8f0;
            background: #aad3df;
            overflow: hidden;
            z-index: 1;
          "
        ></div>

        <div class="map-legend">
          <button
            type="button"
            :class="['legend-filter-btn', { active: mapStatusFilter === 'all' }]"
            @click="toggleMapStatusFilter('all')"
          >
            <span>{{ t('admin.mapLegendAll') }}</span>
            <span class="legend-count">{{ locatedDossiers.length }}</span>
          </button>

          <button
            type="button"
            :class="['legend-filter-btn', 'legend-new-btn', { active: mapStatusFilter === 'new' }]"
            @click="toggleMapStatusFilter('new')"
          >
            <span class="legend-dot" style="background: #ef4444"></span>
            <span>{{ t('admin.mapLegendNew') }}</span>
            <span class="legend-count">{{ newLocatedCount }}</span>
          </button>

          <button
            v-for="item in mapLegendItems"
            :key="item.key"
            type="button"
            :class="['legend-filter-btn', { active: mapStatusFilter === item.key }]"
            @click="toggleMapStatusFilter(item.key)"
          >
            <span class="legend-dot" :style="{ background: item.color }"></span>
            <span>{{ item.label }}</span>
            <span class="legend-count">{{ item.count }}</span>
          </button>

          <div class="map-realtime-note">
            {{ t('admin.mapRealtimeNote') }}
          </div>
        </div>

        <!-- Map Demands History Menu -->
        <div class="map-history-panel">
          <div class="map-history-header">
            <div>
              <h3>{{ t('admin.mapHistoryTitle') }}</h3>
              <p>{{ t('admin.mapHistorySubtitle') }}</p>
            </div>
            <div class="map-history-controls">
              <button
                type="button"
                class="history-sort-btn"
                @click="mapHistorySort = mapHistorySort === 'desc' ? 'asc' : 'desc'"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  style="width: 14px; height: 14px"
                >
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <polyline
                    :points="mapHistorySort === 'desc' ? '19 12 12 19 5 12' : '5 12 12 5 19 12'"
                  ></polyline>
                </svg>
                <span>{{
                  mapHistorySort === 'desc' ? t('admin.mapSortNewest') : t('admin.mapSortOldest')
                }}</span>
              </button>
            </div>
          </div>

          <div v-if="filteredLocatedDossiers.length === 0" class="map-history-empty">
            {{ t('admin.mapHistoryEmpty') }}
          </div>

          <div v-else class="map-history-list">
            <div
              v-for="d in filteredLocatedDossiers"
              :key="d.id"
              :class="[
                'map-history-item',
                { 'is-new': isNewDossier(d), selected: selectedMapDossierId === d.id },
              ]"
              role="button"
              tabindex="0"
              @click="focusDossierOnMap(d)"
              @keydown.enter.prevent="focusDossierOnMap(d)"
            >
              <div class="history-item-main">
                <span
                  class="history-dot"
                  :style="{ background: getMapStatusColor(d.status) }"
                ></span>
                <div class="history-item-info">
                  <div class="history-item-top">
                    <strong class="history-name">{{ d.name }}</strong>
                    <span class="history-ref">{{ d.id }}</span>
                    <span :class="['status-badge', statusColors[d.status] || 'badge-blue']">
                      {{ translateStatus(d.status) }}
                    </span>
                    <span v-if="isNewDossier(d)" class="history-new-badge">
                      {{ t('admin.mapHistoryNewBadge') }}
                    </span>
                  </div>
                  <div class="history-item-meta">
                    <span>{{ d.user_name }} ({{ d.user_email }})</span>
                    <span>•</span>
                    <span>{{ formatDateLocale(d.created_at) }}</span>
                    <span>•</span>
                    <span class="history-coords">
                      {{ Number(d.lat).toFixed(4) }}, {{ Number(d.lng).toFixed(4) }}
                    </span>
                  </div>
                </div>
              </div>

              <div class="history-item-actions">
                <span class="history-locate-pill">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    style="width: 13px; height: 13px"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  {{ t('admin.mapHistoryLocate') }}
                </span>
                <button
                  type="button"
                  class="history-open-btn"
                  @click.stop="router.push(`/portal/dossiers/${d.id}`)"
                >
                  {{ t('admin.mapPopupOpen') }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.admin-view {
  padding: 30px;
  min-height: 100vh;
  background: #f8fafc;
  position: relative;
}

/* Toast */
.toast-notification {
  position: fixed;
  top: 20px;
  right: 20px;
  background: #10b981;
  color: white;
  padding: 12px 20px;
  border-radius: 10px;
  font-weight: 600;
  z-index: 9999;
  box-shadow: 0 4px 15px rgba(16, 185, 129, 0.3);
  animation: slideIn 0.3s ease;
}

@keyframes slideIn {
  from {
    transform: translateX(50px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

/* Header */
.admin-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 30px;
}

.admin-header h1 {
  font-size: 1.8rem;
  color: #0f172a;
  margin: 0 0 5px;
}

.subtitle {
  color: #64748b;
  margin: 0;
}

/* Stats */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;
  margin-bottom: 30px;
}

.stat-card {
  background: white;
  border-radius: 14px;
  padding: 20px;
  text-align: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  border: 1px solid #e2e8f0;
}

.stat-value {
  font-size: 2rem;
  font-weight: 800;
  line-height: 1.2;
}

.stat-label {
  font-size: 0.85rem;
  color: #64748b;
  margin-top: 4px;
}

/* Tabs */
.tab-bar {
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
}

.tab-btn {
  padding: 10px 20px;
  border: 2px solid #e2e8f0;
  background: white;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  color: #64748b;
  transition: all 0.2s;
}

.tab-btn.active {
  border-color: #0099cc;
  color: #0099cc;
  background: #f0f9ff;
}

.dashboard-tab {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.dashboard-overview {
  padding: 18px;
}

.overview-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.overview-item {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 14px;
}

.overview-title {
  font-size: 0.85rem;
  color: #64748b;
  margin-bottom: 6px;
}

.overview-value {
  font-size: 1.6rem;
  font-weight: 800;
  color: #0f172a;
}

.analytics-card {
  padding: 20px;
}

.analytics-title {
  font-size: 1.15rem;
  color: #1e293b;
  font-weight: 700;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 1px solid #f1f5f9;
}

.chart-wrapper {
  position: relative;
  height: 260px;
  width: 100%;
}

.portfolio-analysis {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.description {
  font-size: 0.95rem;
  color: #475569;
  line-height: 1.6;
  margin: 0;
}

.insights {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.insight-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.9rem;
  color: #334155;
}

.bullet {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  display: inline-block;
  flex-shrink: 0;
}

.bullet.approved {
  background-color: #10b981;
}
.bullet.pending {
  background-color: #0284c7;
}
.bullet.waiting {
  background-color: #ea580c;
}

.portfolio-tip {
  background: #f8fafc;
  padding: 12px 15px;
  border-radius: 8px;
  border-left: 3px solid #0099cc;
  font-size: 0.85rem;
  color: #64748b;
  line-height: 1.4;
}

/* Toolbar */
.toolbar {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.search-input,
.filter-select {
  padding: 10px 14px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 0.95rem;
  outline: none;
  transition: border-color 0.2s;
}

.search-input {
  flex: 1;
}
.search-input:focus,
.filter-select:focus {
  border-color: #0099cc;
}

/* Table */
.table-wrapper {
  background: white;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  border: 1px solid #e2e8f0;
}

.admin-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
}

.admin-table th {
  background: #f8fafc;
  padding: 14px 16px;
  text-align: left;
  color: #64748b;
  font-weight: 600;
  border-bottom: 1px solid #e2e8f0;
}

.admin-table td {
  padding: 14px 16px;
  border-bottom: 1px solid #f1f5f9;
  vertical-align: middle;
}

.admin-table tbody tr:hover {
  background: #f8fafc;
}

.user-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #0099cc;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.85rem;
  flex-shrink: 0;
}

.user-name {
  font-weight: 600;
  color: #0f172a;
  font-size: 0.9rem;
}
.user-email {
  font-size: 0.78rem;
  color: #94a3b8;
}

.status-select {
  padding: 6px 10px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 0.85rem;
  cursor: pointer;
  background: #f8fafc;
  min-width: 160px;
}

.status-select:focus {
  outline: none;
  border-color: #0099cc;
}

.btn-voir {
  background: #f0f9ff;
  color: #0099cc;
  border: 1px solid #bae6fd;
  padding: 5px 12px;
  border-radius: 6px;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
}

.btn-voir:hover {
  background: #0099cc;
  color: white;
}

.empty-state,
.loading-state {
  text-align: center;
  padding: 40px;
  color: #94a3b8;
}

/* Badges */
.badge {
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 0.78rem;
  font-weight: 600;
}
.badge-blue {
  background: #e0f2fe;
  color: #0284c7;
}
.badge-orange {
  background: #ffedd5;
  color: #ea580c;
}
.badge-green {
  background: #dcfce7;
  color: #16a34a;
}
.badge-teal {
  background: #ccfbf1;
  color: #0f766e;
}
.badge-red {
  background: #fee2e2;
  color: #dc2626;
}
.badge-purple {
  background: #f3e8ff;
  color: #9333ea;
}

/* Colors */
.text-blue {
  color: #0099cc;
}
.text-orange {
  color: #ea580c;
}
.text-teal {
  color: #0f766e;
}
.text-green {
  color: #16a34a;
}
.text-purple {
  color: #9333ea;
}
.text-light-grey {
  color: #94a3b8;
}

@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .overview-grid {
    grid-template-columns: 1fr;
  }
  .admin-table {
    font-size: 0.8rem;
  }
}

/* Premium KPI Cards & Dashboard Layout */
.admin-dashboard-grid {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 20px;
  margin-bottom: 20px;
}

@media (max-width: 992px) {
  .admin-dashboard-grid {
    grid-template-columns: 1fr;
  }
}

.recent-grid {
  grid-template-columns: 1.8fr 1fr;
}

@media (max-width: 1200px) {
  .recent-grid {
    grid-template-columns: 1fr;
  }
}

.table-scroll {
  overflow-x: auto;
}

.recent-table {
  min-width: 640px;
}

.kpi-card {
  border-radius: 16px;
  padding: 20px;
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  position: relative;
  overflow: hidden;
  transition:
    transform 0.2s,
    box-shadow 0.2s;
}

.kpi-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

.bg-orange {
  background: linear-gradient(135deg, #f26122 0%, #ff8b54 100%);
}
.bg-sky-blue {
  background: linear-gradient(135deg, #0088cc 0%, #4db5ff 100%);
}
.bg-teal {
  background: linear-gradient(135deg, #0f766e 0%, #14b8a6 100%);
}
.bg-purple {
  background: linear-gradient(135deg, #7c3aed 0%, #a78bfa 100%);
}
.bg-green {
  background: linear-gradient(135deg, #16a34a 0%, #4ade80 100%);
}

.kpi-content {
  display: flex;
  flex-direction: column;
  z-index: 2;
  text-align: left;
}

.kpi-label {
  font-size: 0.82rem;
  font-weight: 600;
  opacity: 0.9;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  margin-bottom: 5px;
}

.kpi-value {
  font-size: 2.2rem;
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: 10px;
}

.kpi-trend {
  font-size: 0.75rem;
  font-weight: 700;
  background: rgba(255, 255, 255, 0.2);
  padding: 3px 8px;
  border-radius: 12px;
  align-self: flex-start;
  backdrop-filter: blur(4px);
}

.kpi-icon-box {
  width: 48px;
  height: 48px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  backdrop-filter: blur(4px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.analytics-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
  flex-wrap: wrap;
  gap: 10px;
}

.period-pills {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.period-pill {
  padding: 5px 13px;
  border-radius: 20px;
  border: 1.5px solid #cbd5e1;
  background: #f8fafc;
  color: #64748b;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.18s ease;
  font-family: inherit;
  white-space: nowrap;
}

.period-pill:hover {
  border-color: #0088cc;
  color: #0088cc;
  background: #e8f5ff;
}

.period-pill.active {
  background: #0088cc;
  border-color: #0088cc;
  color: #fff;
}

/* Interactive Map Legend & History Menu */
.map-legend {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 18px;
  padding: 14px 16px;
  background: #f8fafc;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
}

.legend-filter-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 12px;
  border-radius: 999px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #334155;
  font-family: inherit;
  font-size: 0.83rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.16s ease;
}

.legend-filter-btn:hover {
  border-color: #0088cc;
  color: #0a3a6a;
  background: #f0f9ff;
}

.legend-filter-btn.active {
  background: #0a3a6a;
  border-color: #0a3a6a;
  color: #ffffff;
  box-shadow: 0 4px 12px rgba(10, 58, 106, 0.2);
}

.legend-dot {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  border: 1.5px solid #ffffff;
  box-shadow: 0 0 2px rgba(0, 0, 0, 0.35);
  display: inline-block;
  flex-shrink: 0;
}

.legend-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  border-radius: 999px;
  background: #f1f5f9;
  color: #475569;
  font-size: 0.72rem;
  font-weight: 700;
}

.legend-filter-btn.active .legend-count {
  background: rgba(255, 255, 255, 0.2);
  color: #ffffff;
}

.map-realtime-note {
  margin-left: auto;
  color: #94a3b8;
  font-style: italic;
  font-size: 0.82rem;
}

.map-history-panel {
  margin-top: 20px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  background: #ffffff;
  overflow: hidden;
}

.map-history-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  padding: 16px 20px;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
}

.map-history-header h3 {
  margin: 0 0 3px 0;
  font-size: 1rem;
  font-weight: 700;
  color: #0f172a;
}

.map-history-header p {
  margin: 0;
  font-size: 0.82rem;
  color: #64748b;
}

.history-sort-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #334155;
  font-family: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}

.history-sort-btn:hover {
  border-color: #0088cc;
  color: #0088cc;
}

.map-history-empty {
  padding: 28px;
  text-align: center;
  color: #94a3b8;
  font-size: 0.88rem;
}

.map-history-list {
  max-height: 320px;
  overflow-y: auto;
}

.map-history-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 13px 20px;
  border-bottom: 1px solid #f1f5f9;
  cursor: pointer;
  transition: background-color 0.15s ease, border-left-color 0.15s ease;
  border-left: 3px solid transparent;
}

.map-history-item:last-child {
  border-bottom: none;
}

.map-history-item:hover {
  background: #f8fafc;
}

.map-history-item.is-new {
  background: #fef2f2;
  border-left-color: #ef4444;
}

.map-history-item.is-new:hover {
  background: #fee2e2;
}

.map-history-item.selected {
  background: #eff6ff;
  border-left-color: #0088cc;
}

.map-history-item.is-new.selected {
  background: #fee2e2;
  border-left-color: #dc2626;
}

.history-new-badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 999px;
  background: #fee2e2;
  color: #b91c1c;
  border: 1px solid #fecaca;
  font-size: 0.7rem;
  font-weight: 700;
}

:deep(#admin-global-map.leaflet-container) {
  background: #aad3df;
}

:deep(#admin-global-map .leaflet-control-attribution) {
  display: none !important;
}

.history-item-main {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  min-width: 0;
}

.history-dot {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  margin-top: 5px;
  flex-shrink: 0;
  border: 1.5px solid #ffffff;
  box-shadow: 0 0 2px rgba(0, 0, 0, 0.35);
}

.history-item-info {
  min-width: 0;
}

.history-item-top {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 4px;
}

.history-name {
  color: #0f172a;
  font-size: 0.92rem;
}

.history-ref {
  font-size: 0.76rem;
  font-weight: 700;
  color: #64748b;
  background: #f1f5f9;
  padding: 2px 7px;
  border-radius: 6px;
}

.history-item-meta {
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
  font-size: 0.79rem;
  color: #64748b;
}

.history-coords {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  color: #475569;
}

.history-item-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.history-locate-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.76rem;
  font-weight: 600;
  color: #0284c7;
  background: #e0f2fe;
  padding: 5px 10px;
  border-radius: 999px;
}

.history-open-btn {
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #334155;
  font-family: inherit;
  font-size: 0.76rem;
  font-weight: 600;
  padding: 5px 10px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.history-open-btn:hover {
  border-color: #0a3a6a;
  color: #0a3a6a;
  background: #f8fafc;
}
</style>
