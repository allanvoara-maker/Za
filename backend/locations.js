/**
 * Geographic locations catalog and helpers for trademark originality & location conflict detection.
 * Ensures that both exact place names (e.g. "Tokyo") and near-variants (e.g. "Tokyoo")
 * are detected and compared just like existing trademarks.
 */

function normalizeLocationText(str) {
  if (!str) return ''
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/['’\-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function collapseDuplicateLetters(str) {
  return normalizeLocationText(str).replace(/([a-z0-9])\1+/g, '$1')
}

const RAW_GEOGRAPHIC_PLACES = [
  // ── Madagascar (Cities, Towns, Regions, Islands, Landmarks) ──────────────────
  { name: 'Madagascar', owner: 'Pays — Afrique', country: 'MG' },
  { name: 'Mada', owner: 'Abréviation — Madagascar', country: 'MG' },
  { name: 'Antananarivo', owner: 'Capitale — Madagascar', country: 'MG' },
  { name: 'Tananarive', owner: 'Capitale — Madagascar', country: 'MG' },
  { name: 'Tana', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Toamasina', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Tamatave', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Antsirabe', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Fianarantsoa', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Mahajanga', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Majunga', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Toliara', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Tuléar', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Antsiranana', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Diego Suarez', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Diego', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Nosy Be', owner: 'Île / Ville — Madagascar', country: 'MG' },
  { name: 'Sainte Marie', owner: 'Île — Madagascar', country: 'MG' },
  { name: 'Nosy Boraha', owner: 'Île — Madagascar', country: 'MG' },
  { name: 'Sambava', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Antalaha', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Taolagnaro', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Tolanaro', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Fort Dauphin', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Morondava', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Ambatondrazaka', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Manakara', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Farafangana', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Mananjary', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Maroantsetra', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Ambositra', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Tsiroanomandidy', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Ankazobe', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Ihosy', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Moramanga', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Ambanja', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Ambilobe', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Vohemar', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Andapa', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Antsohihy', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Maintirano', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Ambalavao', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Betafo', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Arivonimamo', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Ivato', owner: 'Commune — Madagascar', country: 'MG' },
  { name: 'Mahanoro', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Vatomandry', owner: 'Ville — Madagascar', country: 'MG' },
  { name: 'Nosy Komba', owner: 'Île — Madagascar', country: 'MG' },
  { name: 'Nosy Iranja', owner: 'Île — Madagascar', country: 'MG' },
  { name: 'Isalo', owner: 'Région naturelle — Madagascar', country: 'MG' },
  { name: 'Analamanga', owner: 'Région — Madagascar', country: 'MG' },
  { name: 'Boeny', owner: 'Région — Madagascar', country: 'MG' },
  { name: 'Atsinanana', owner: 'Région — Madagascar', country: 'MG' },
  { name: 'Vakinankaratra', owner: 'Région — Madagascar', country: 'MG' },
  { name: 'Menabe', owner: 'Région — Madagascar', country: 'MG' },
  { name: 'Anosy', owner: 'Région — Madagascar', country: 'MG' },
  { name: 'Itasy', owner: 'Région — Madagascar', country: 'MG' },
  { name: 'Bongolava', owner: 'Région — Madagascar', country: 'MG' },
  { name: 'Sava', owner: 'Région — Madagascar', country: 'MG' },
  { name: 'Diana', owner: 'Région — Madagascar', country: 'MG' },
  { name: 'Androy', owner: 'Région — Madagascar', country: 'MG' },

  // ── Continents & Major World Regions ─────────────────────────────────────────
  { name: 'Africa', owner: 'Continent', country: 'INTL' },
  { name: 'Afrique', owner: 'Continent', country: 'INTL' },
  { name: 'Asia', owner: 'Continent', country: 'INTL' },
  { name: 'Asie', owner: 'Continent', country: 'INTL' },
  { name: 'Europe', owner: 'Continent', country: 'INTL' },
  { name: 'America', owner: 'Continent', country: 'INTL' },
  { name: 'Amérique', owner: 'Continent', country: 'INTL' },
  { name: 'Oceania', owner: 'Continent', country: 'INTL' },
  { name: 'Océanie', owner: 'Continent', country: 'INTL' },
  { name: 'Antarctica', owner: 'Continent', country: 'INTL' },
  { name: 'Antarctique', owner: 'Continent', country: 'INTL' },

  // ── Major Countries (English & French) ───────────────────────────────────────
  { name: 'USA', owner: 'Pays — Amérique du Nord', country: 'US' },
  { name: 'United States', owner: 'Pays — Amérique du Nord', country: 'US' },
  { name: 'États-Unis', owner: 'Pays — Amérique du Nord', country: 'US' },
  { name: 'Canada', owner: 'Pays — Amérique du Nord', country: 'CA' },
  { name: 'Mexico', owner: 'Pays — Amérique du Nord', country: 'MX' },
  { name: 'Mexique', owner: 'Pays — Amérique du Nord', country: 'MX' },
  { name: 'Brazil', owner: 'Pays — Amérique du Sud', country: 'BR' },
  { name: 'Brésil', owner: 'Pays — Amérique du Sud', country: 'BR' },
  { name: 'Argentina', owner: 'Pays — Amérique du Sud', country: 'AR' },
  { name: 'Argentine', owner: 'Pays — Amérique du Sud', country: 'AR' },
  { name: 'Colombia', owner: 'Pays — Amérique du Sud', country: 'CO' },
  { name: 'Colombie', owner: 'Pays — Amérique du Sud', country: 'CO' },
  { name: 'Chile', owner: 'Pays — Amérique du Sud', country: 'CL' },
  { name: 'Chili', owner: 'Pays — Amérique du Sud', country: 'CL' },
  { name: 'Peru', owner: 'Pays — Amérique du Sud', country: 'PE' },
  { name: 'Pérou', owner: 'Pays — Amérique du Sud', country: 'PE' },
  { name: 'France', owner: 'Pays — Europe', country: 'FR' },
  { name: 'Germany', owner: 'Pays — Europe', country: 'DE' },
  { name: 'Allemagne', owner: 'Pays — Europe', country: 'DE' },
  { name: 'Italy', owner: 'Pays — Europe', country: 'IT' },
  { name: 'Italie', owner: 'Pays — Europe', country: 'IT' },
  { name: 'Spain', owner: 'Pays — Europe', country: 'ES' },
  { name: 'Espagne', owner: 'Pays — Europe', country: 'ES' },
  { name: 'Portugal', owner: 'Pays — Europe', country: 'PT' },
  { name: 'United Kingdom', owner: 'Pays — Europe', country: 'UK' },
  { name: 'Royaume-Uni', owner: 'Pays — Europe', country: 'UK' },
  { name: 'England', owner: 'Pays — Europe', country: 'UK' },
  { name: 'Angleterre', owner: 'Pays — Europe', country: 'UK' },
  { name: 'Scotland', owner: 'Nation — Royaume-Uni', country: 'UK' },
  { name: 'Écosse', owner: 'Nation — Royaume-Uni', country: 'UK' },
  { name: 'Ireland', owner: 'Pays — Europe', country: 'IE' },
  { name: 'Irlande', owner: 'Pays — Europe', country: 'IE' },
  { name: 'Switzerland', owner: 'Pays — Europe', country: 'CH' },
  { name: 'Suisse', owner: 'Pays — Europe', country: 'CH' },
  { name: 'Belgium', owner: 'Pays — Europe', country: 'BE' },
  { name: 'Belgique', owner: 'Pays — Europe', country: 'BE' },
  { name: 'Netherlands', owner: 'Pays — Europe', country: 'NL' },
  { name: 'Pays-Bas', owner: 'Pays — Europe', country: 'NL' },
  { name: 'Hollande', owner: 'Région / Pays — Europe', country: 'NL' },
  { name: 'Sweden', owner: 'Pays — Europe', country: 'SE' },
  { name: 'Suède', owner: 'Pays — Europe', country: 'SE' },
  { name: 'Norway', owner: 'Pays — Europe', country: 'NO' },
  { name: 'Norvège', owner: 'Pays — Europe', country: 'NO' },
  { name: 'Denmark', owner: 'Pays — Europe', country: 'DK' },
  { name: 'Danemark', owner: 'Pays — Europe', country: 'DK' },
  { name: 'Finland', owner: 'Pays — Europe', country: 'FI' },
  { name: 'Finlande', owner: 'Pays — Europe', country: 'FI' },
  { name: 'Poland', owner: 'Pays — Europe', country: 'PL' },
  { name: 'Pologne', owner: 'Pays — Europe', country: 'PL' },
  { name: 'Austria', owner: 'Pays — Europe', country: 'AT' },
  { name: 'Autriche', owner: 'Pays — Europe', country: 'AT' },
  { name: 'Greece', owner: 'Pays — Europe', country: 'GR' },
  { name: 'Grèce', owner: 'Pays — Europe', country: 'GR' },
  { name: 'Turkey', owner: 'Pays — Europe / Asie', country: 'TR' },
  { name: 'Turquie', owner: 'Pays — Europe / Asie', country: 'TR' },
  { name: 'Russia', owner: 'Pays — Europe / Asie', country: 'RU' },
  { name: 'Russie', owner: 'Pays — Europe / Asie', country: 'RU' },
  { name: 'Ukraine', owner: 'Pays — Europe', country: 'UA' },
  { name: 'Japan', owner: 'Pays — Asie', country: 'JP' },
  { name: 'Japon', owner: 'Pays — Asie', country: 'JP' },
  { name: 'China', owner: 'Pays — Asie', country: 'CN' },
  { name: 'Chine', owner: 'Pays — Asie', country: 'CN' },
  { name: 'South Korea', owner: 'Pays — Asie', country: 'KR' },
  { name: 'Corée du Sud', owner: 'Pays — Asie', country: 'KR' },
  { name: 'India', owner: 'Pays — Asie', country: 'IN' },
  { name: 'Inde', owner: 'Pays — Asie', country: 'IN' },
  { name: 'Thailand', owner: 'Pays — Asie', country: 'TH' },
  { name: 'Thaïlande', owner: 'Pays — Asie', country: 'TH' },
  { name: 'Vietnam', owner: 'Pays — Asie', country: 'VN' },
  { name: 'Indonesia', owner: 'Pays — Asie', country: 'ID' },
  { name: 'Indonésie', owner: 'Pays — Asie', country: 'ID' },
  { name: 'Malaysia', owner: 'Pays — Asie', country: 'MY' },
  { name: 'Malaisie', owner: 'Pays — Asie', country: 'MY' },
  { name: 'Philippines', owner: 'Pays — Asie', country: 'PH' },
  { name: 'Australia', owner: 'Pays — Océanie', country: 'AU' },
  { name: 'Australie', owner: 'Pays — Océanie', country: 'AU' },
  { name: 'New Zealand', owner: 'Pays — Océanie', country: 'NZ' },
  { name: 'Nouvelle-Zélande', owner: 'Pays — Océanie', country: 'NZ' },
  { name: 'Egypt', owner: 'Pays — Afrique', country: 'EG' },
  { name: 'Égypte', owner: 'Pays — Afrique', country: 'EG' },
  { name: 'Morocco', owner: 'Pays — Afrique', country: 'MA' },
  { name: 'Maroc', owner: 'Pays — Afrique', country: 'MA' },
  { name: 'Algeria', owner: 'Pays — Afrique', country: 'DZ' },
  { name: 'Algérie', owner: 'Pays — Afrique', country: 'DZ' },
  { name: 'Tunisia', owner: 'Pays — Afrique', country: 'TN' },
  { name: 'Tunisie', owner: 'Pays — Afrique', country: 'TN' },
  { name: 'Senegal', owner: 'Pays — Afrique', country: 'SN' },
  { name: 'Sénégal', owner: 'Pays — Afrique', country: 'SN' },
  { name: 'Nigeria', owner: 'Pays — Afrique', country: 'NG' },
  { name: 'Kenya', owner: 'Pays — Afrique', country: 'KE' },
  { name: 'Ethiopia', owner: 'Pays — Afrique', country: 'ET' },
  { name: 'Éthiopie', owner: 'Pays — Afrique', country: 'ET' },
  { name: 'Tanzania', owner: 'Pays — Afrique', country: 'TZ' },
  { name: 'Tanzanie', owner: 'Pays — Afrique', country: 'TZ' },
  { name: 'South Africa', owner: 'Pays — Afrique', country: 'ZA' },
  { name: 'Afrique du Sud', owner: 'Pays — Afrique', country: 'ZA' },
  { name: 'Mauritius', owner: 'Pays — Océan Indien', country: 'MU' },
  { name: 'Île Maurice', owner: 'Pays — Océan Indien', country: 'MU' },
  { name: 'Réunion', owner: 'Île / Territoire — Océan Indien', country: 'RE' },
  { name: 'La Réunion', owner: 'Île / Territoire — Océan Indien', country: 'RE' },
  { name: 'Seychelles', owner: 'Pays — Océan Indien', country: 'SC' },
  { name: 'Comoros', owner: 'Pays — Océan Indien', country: 'KM' },
  { name: 'Comores', owner: 'Pays — Océan Indien', country: 'KM' },
  { name: 'Mayotte', owner: 'Île / Territoire — Océan Indien', country: 'YT' },
  { name: 'Saudi Arabia', owner: 'Pays — Moyen-Orient', country: 'SA' },
  { name: 'Arabie Saoudite', owner: 'Pays — Moyen-Orient', country: 'SA' },
  { name: 'Qatar', owner: 'Pays — Moyen-Orient', country: 'QA' },
  { name: 'Israel', owner: 'Pays — Moyen-Orient', country: 'IL' },

  // ── Major World Cities & Capitals ────────────────────────────────────────────
  { name: 'Tokyo', owner: 'Capitale — Japon', country: 'JP' },
  { name: 'Kyoto', owner: 'Ville — Japon', country: 'JP' },
  { name: 'Osaka', owner: 'Ville — Japon', country: 'JP' },
  { name: 'Yokohama', owner: 'Ville — Japon', country: 'JP' },
  { name: 'Sapporo', owner: 'Ville — Japon', country: 'JP' },
  { name: 'Nagoya', owner: 'Ville — Japon', country: 'JP' },
  { name: 'Kobe', owner: 'Ville — Japon', country: 'JP' },
  { name: 'Fukuoka', owner: 'Ville — Japon', country: 'JP' },
  { name: 'Hiroshima', owner: 'Ville — Japon', country: 'JP' },
  { name: 'Okinawa', owner: 'Préfecture / Île — Japon', country: 'JP' },
  { name: 'Paris', owner: 'Capitale — France', country: 'FR' },
  { name: 'Marseille', owner: 'Ville — France', country: 'FR' },
  { name: 'Lyon', owner: 'Ville — France', country: 'FR' },
  { name: 'Toulouse', owner: 'Ville — France', country: 'FR' },
  { name: 'Nice', owner: 'Ville — France', country: 'FR' },
  { name: 'Nantes', owner: 'Ville — France', country: 'FR' },
  { name: 'Strasbourg', owner: 'Ville — France', country: 'FR' },
  { name: 'Bordeaux', owner: 'Ville — France', country: 'FR' },
  { name: 'Lille', owner: 'Ville — France', country: 'FR' },
  { name: 'London', owner: 'Capitale — Royaume-Uni', country: 'UK' },
  { name: 'Londres', owner: 'Capitale — Royaume-Uni', country: 'UK' },
  { name: 'Manchester', owner: 'Ville — Royaume-Uni', country: 'UK' },
  { name: 'Liverpool', owner: 'Ville — Royaume-Uni', country: 'UK' },
  { name: 'Birmingham', owner: 'Ville — Royaume-Uni', country: 'UK' },
  { name: 'Edinburgh', owner: 'Ville — Royaume-Uni', country: 'UK' },
  { name: 'Dublin', owner: 'Capitale — Irlande', country: 'IE' },
  { name: 'New York', owner: 'Ville — États-Unis', country: 'US' },
  { name: 'Los Angeles', owner: 'Ville — États-Unis', country: 'US' },
  { name: 'Chicago', owner: 'Ville — États-Unis', country: 'US' },
  { name: 'Miami', owner: 'Ville — États-Unis', country: 'US' },
  { name: 'San Francisco', owner: 'Ville — États-Unis', country: 'US' },
  { name: 'Houston', owner: 'Ville — États-Unis', country: 'US' },
  { name: 'Boston', owner: 'Ville — États-Unis', country: 'US' },
  { name: 'Seattle', owner: 'Ville — États-Unis', country: 'US' },
  { name: 'Las Vegas', owner: 'Ville — États-Unis', country: 'US' },
  { name: 'Washington', owner: 'Capitale — États-Unis', country: 'US' },
  { name: 'California', owner: 'État — États-Unis', country: 'US' },
  { name: 'Californie', owner: 'État — États-Unis', country: 'US' },
  { name: 'Texas', owner: 'État — États-Unis', country: 'US' },
  { name: 'Florida', owner: 'État — États-Unis', country: 'US' },
  { name: 'Hawaii', owner: 'État / Archipel — États-Unis', country: 'US' },
  { name: 'Beijing', owner: 'Capitale — Chine', country: 'CN' },
  { name: 'Pékin', owner: 'Capitale — Chine', country: 'CN' },
  { name: 'Shanghai', owner: 'Ville — Chine', country: 'CN' },
  { name: 'Hong Kong', owner: 'Territoire — Chine', country: 'HK' },
  { name: 'Shenzhen', owner: 'Ville — Chine', country: 'CN' },
  { name: 'Guangzhou', owner: 'Ville — Chine', country: 'CN' },
  { name: 'Seoul', owner: 'Capitale — Corée du Sud', country: 'KR' },
  { name: 'Busan', owner: 'Ville — Corée du Sud', country: 'KR' },
  { name: 'Bangkok', owner: 'Capitale — Thaïlande', country: 'TH' },
  { name: 'Singapore', owner: 'Cité-État — Asie', country: 'SG' },
  { name: 'Singapour', owner: 'Cité-État — Asie', country: 'SG' },
  { name: 'Jakarta', owner: 'Capitale — Indonésie', country: 'ID' },
  { name: 'Bali', owner: 'Île — Indonésie', country: 'ID' },
  { name: 'Manila', owner: 'Capitale — Philippines', country: 'PH' },
  { name: 'Hanoi', owner: 'Capitale — Vietnam', country: 'VN' },
  { name: 'Mumbai', owner: 'Ville — Inde', country: 'IN' },
  { name: 'Delhi', owner: 'Ville — Inde', country: 'IN' },
  { name: 'New Delhi', owner: 'Capitale — Inde', country: 'IN' },
  { name: 'Bangalore', owner: 'Ville — Inde', country: 'IN' },
  { name: 'Dubai', owner: 'Émirat / Ville — EAU', country: 'AE' },
  { name: 'Abu Dhabi', owner: 'Capitale — EAU', country: 'AE' },
  { name: 'Doha', owner: 'Capitale — Qatar', country: 'QA' },
  { name: 'Riyadh', owner: 'Capitale — Arabie Saoudite', country: 'SA' },
  { name: 'Cairo', owner: 'Capitale — Égypte', country: 'EG' },
  { name: 'Le Caire', owner: 'Capitale — Égypte', country: 'EG' },
  { name: 'Casablanca', owner: 'Ville — Maroc', country: 'MA' },
  { name: 'Marrakech', owner: 'Ville — Maroc', country: 'MA' },
  { name: 'Rabat', owner: 'Capitale — Maroc', country: 'MA' },
  { name: 'Tunis', owner: 'Capitale — Tunisie', country: 'TN' },
  { name: 'Algiers', owner: 'Capitale — Algérie', country: 'DZ' },
  { name: 'Alger', owner: 'Capitale — Algérie', country: 'DZ' },
  { name: 'Dakar', owner: 'Capitale — Sénégal', country: 'SN' },
  { name: 'Abidjan', owner: 'Ville — Côte d’Ivoire', country: 'CI' },
  { name: 'Nairobi', owner: 'Capitale — Kenya', country: 'KE' },
  { name: 'Lagos', owner: 'Ville — Nigeria', country: 'NG' },
  { name: 'Johannesburg', owner: 'Ville — Afrique du Sud', country: 'ZA' },
  { name: 'Cape Town', owner: 'Ville — Afrique du Sud', country: 'ZA' },
  { name: 'Le Cap', owner: 'Ville — Afrique du Sud', country: 'ZA' },
  { name: 'Addis Ababa', owner: 'Capitale — Éthiopie', country: 'ET' },
  { name: 'Port Louis', owner: 'Capitale — Île Maurice', country: 'MU' },
  { name: 'Saint-Denis', owner: 'Ville — La Réunion', country: 'RE' },
  { name: 'Rome', owner: 'Capitale — Italie', country: 'IT' },
  { name: 'Roma', owner: 'Capitale — Italie', country: 'IT' },
  { name: 'Milan', owner: 'Ville — Italie', country: 'IT' },
  { name: 'Venice', owner: 'Ville — Italie', country: 'IT' },
  { name: 'Venise', owner: 'Ville — Italie', country: 'IT' },
  { name: 'Florence', owner: 'Ville — Italie', country: 'IT' },
  { name: 'Naples', owner: 'Ville — Italie', country: 'IT' },
  { name: 'Madrid', owner: 'Capitale — Espagne', country: 'ES' },
  { name: 'Barcelona', owner: 'Ville — Espagne', country: 'ES' },
  { name: 'Barcelone', owner: 'Ville — Espagne', country: 'ES' },
  { name: 'Seville', owner: 'Ville — Espagne', country: 'ES' },
  { name: 'Lisbon', owner: 'Capitale — Portugal', country: 'PT' },
  { name: 'Lisbonne', owner: 'Capitale — Portugal', country: 'PT' },
  { name: 'Berlin', owner: 'Capitale — Allemagne', country: 'DE' },
  { name: 'Munich', owner: 'Ville — Allemagne', country: 'DE' },
  { name: 'Hamburg', owner: 'Ville — Allemagne', country: 'DE' },
  { name: 'Frankfurt', owner: 'Ville — Allemagne', country: 'DE' },
  { name: 'Amsterdam', owner: 'Capitale — Pays-Bas', country: 'NL' },
  { name: 'Rotterdam', owner: 'Ville — Pays-Bas', country: 'NL' },
  { name: 'Brussels', owner: 'Capitale — Belgique', country: 'BE' },
  { name: 'Bruxelles', owner: 'Capitale — Belgique', country: 'BE' },
  { name: 'Zurich', owner: 'Ville — Suisse', country: 'CH' },
  { name: 'Geneva', owner: 'Ville — Suisse', country: 'CH' },
  { name: 'Genève', owner: 'Ville — Suisse', country: 'CH' },
  { name: 'Bern', owner: 'Capitale — Suisse', country: 'CH' },
  { name: 'Vienna', owner: 'Capitale — Autriche', country: 'AT' },
  { name: 'Vienne', owner: 'Capitale — Autriche', country: 'AT' },
  { name: 'Prague', owner: 'Capitale — Tchéquie', country: 'CZ' },
  { name: 'Warsaw', owner: 'Capitale — Pologne', country: 'PL' },
  { name: 'Varsovie', owner: 'Capitale — Pologne', country: 'PL' },
  { name: 'Krakow', owner: 'Ville — Pologne', country: 'PL' },
  { name: 'Budapest', owner: 'Capitale — Hongrie', country: 'HU' },
  { name: 'Athens', owner: 'Capitale — Grèce', country: 'GR' },
  { name: 'Athènes', owner: 'Capitale — Grèce', country: 'GR' },
  { name: 'Istanbul', owner: 'Ville — Turquie', country: 'TR' },
  { name: 'Moscow', owner: 'Capitale — Russie', country: 'RU' },
  { name: 'Moscou', owner: 'Capitale — Russie', country: 'RU' },
  { name: 'Stockholm', owner: 'Capitale — Suède', country: 'SE' },
  { name: 'Oslo', owner: 'Capitale — Norvège', country: 'NO' },
  { name: 'Copenhagen', owner: 'Capitale — Danemark', country: 'DK' },
  { name: 'Copenhague', owner: 'Capitale — Danemark', country: 'DK' },
  { name: 'Helsinki', owner: 'Capitale — Finlande', country: 'FI' },
  { name: 'Toronto', owner: 'Ville — Canada', country: 'CA' },
  { name: 'Montreal', owner: 'Ville — Canada', country: 'CA' },
  { name: 'Montréal', owner: 'Ville — Canada', country: 'CA' },
  { name: 'Vancouver', owner: 'Ville — Canada', country: 'CA' },
  { name: 'Ottawa', owner: 'Capitale — Canada', country: 'CA' },
  { name: 'Rio de Janeiro', owner: 'Ville — Brésil', country: 'BR' },
  { name: 'Sao Paulo', owner: 'Ville — Brésil', country: 'BR' },
  { name: 'Buenos Aires', owner: 'Capitale — Argentine', country: 'AR' },
  { name: 'Santiago', owner: 'Capitale — Chili', country: 'CL' },
  { name: 'Bogota', owner: 'Capitale — Colombie', country: 'CO' },
  { name: 'Lima', owner: 'Capitale — Pérou', country: 'PE' },
  { name: 'Sydney', owner: 'Ville — Australie', country: 'AU' },
  { name: 'Melbourne', owner: 'Ville — Australie', country: 'AU' },
  { name: 'Auckland', owner: 'Ville — Nouvelle-Zélande', country: 'NZ' },
]

const GEOGRAPHIC_PLACE_CANDIDATES = RAW_GEOGRAPHIC_PLACES.map((loc) => ({
  name: loc.name,
  owner: loc.owner,
  country: loc.country,
  status: 'Lieu géographique',
  isLocation: true,
}))

const EXACT_LOCATION_MAP = new Map()
for (const loc of GEOGRAPHIC_PLACE_CANDIDATES) {
  EXACT_LOCATION_MAP.set(normalizeLocationText(loc.name), loc)
}

/**
 * Checks whether `name` is an exact existing geographic location.
 * Also asks Gemini (when available) for both exact confirmation and closely similar real-world places.
 */
async function checkIfGeographicLocation(name, geminiKey) {
  const normalized = normalizeLocationText(name)
  const exactLocal = EXACT_LOCATION_MAP.get(normalized)

  if (exactLocal) {
    return {
      isLocation: true,
      details: `Le nom "${name}" correspond à une localisation géographique (${exactLocal.owner}).`,
      similarLocations: [],
    }
  }

  let similarLocations = []

  // If Gemini key is available, check globally for exact match OR close real-world places
  if (geminiKey) {
    try {
      const prompt = `Tu es un expert en propriété intellectuelle à l'OMAPI.
Analyse le nom de marque proposé : "${name}".
1) Détermine si "${name}" correspond EXACTEMENT à un lieu géographique réel existant (ville, commune, province, région, État, île, continent ou pays connu dans le monde, par exemple Tokyo, Paris, Tamatave, Madagascar, etc.). Attention : une variante orthographique inventée comme "Tokyoo" ou "Pariis" n'est PAS un lieu exact (isLocation = false).
2) Liste jusqu'à 3 lieux géographiques réels existants dans le monde dont l'orthographe ou la prononciation est très proche de "${name}" (par exemple pour "Tokyoo", retourne "Tokyo" ; pour "Berliin", retourne "Berlin").

Réponds STRICTEMENT en JSON :
{"isLocation": true/false, "details": "explication succincte en français", "similarLocations": [{"name": "Nom exact du lieu", "country": "Code ISO 2 lettres ex JP", "owner": "Ville / Pays"}]}`

      const geminiResponse = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: 'application/json' },
          }),
        },
      )

      if (geminiResponse.ok) {
        const data = await geminiResponse.json()
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '{}'
        const result = JSON.parse(text.trim())

        if (Array.isArray(result.similarLocations)) {
          similarLocations = result.similarLocations
            .filter((loc) => loc && loc.name)
            .map((loc) => ({
              name: String(loc.name).trim(),
              owner: String(loc.owner || 'Localisation géographique').trim(),
              country: String(loc.country || 'INTL')
                .trim()
                .toUpperCase()
                .slice(0, 4),
              status: 'Lieu géographique',
              isLocation: true,
            }))
        }

        if (result.isLocation) {
          return {
            isLocation: true,
            details:
              result.details ||
              `Le nom "${name}" est identifié comme une localisation géographique.`,
            similarLocations,
          }
        }
      }
    } catch (e) {
      console.warn('Gemini location check failed:', e.message)
    }
  }

  return { isLocation: false, similarLocations }
}

/**
 * Fetches dynamic real-life geographic candidates via OpenStreetMap Nominatim
 * (including collapsed duplicate letter variants like "tokyoo" -> "tokyo")
 * when local catalog didn't already have an obvious near-exact match.
 */
async function fetchDynamicLocationCandidates(name) {
  const candidates = []
  const trimmed = (name || '').trim()
  if (trimmed.length < 3) return candidates

  const queries = [trimmed]
  const collapsed = collapseDuplicateLetters(trimmed)
  if (collapsed && collapsed !== normalizeLocationText(trimmed) && collapsed.length >= 3) {
    queries.push(collapsed)
  }

  for (const q of queries) {
    try {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 2000)
      const url = `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=4&q=${encodeURIComponent(q)}`
      const response = await fetch(url, {
        signal: controller.signal,
        headers: { 'User-Agent': 'OMAPI-Portal-OriginalityChecker/1.0' },
      })
      clearTimeout(timeoutId)

      if (!response.ok) continue
      const data = await response.json()
      if (!Array.isArray(data)) continue

      for (const item of data) {
        if (item.class !== 'place' && item.class !== 'boundary') continue
        const placeName =
          item.name ||
          (typeof item.display_name === 'string' ? item.display_name.split(',')[0].trim() : '')
        if (!placeName) continue

        const countryCode = (item.address?.country_code || 'INTL').toUpperCase()
        const countryName = item.address?.country || 'Monde'
        const placeType = item.addresstype || item.type || 'Lieu'
        const typeLabel =
          placeType === 'country'
            ? 'Pays'
            : placeType === 'city' || placeType === 'town' || placeType === 'village'
              ? `Ville — ${countryName}`
              : `Lieu — ${countryName}`

        candidates.push({
          name: placeName,
          owner: typeLabel,
          country: countryCode,
          status: 'Lieu géographique',
          isLocation: true,
        })
      }
    } catch {
      // Ignore network/timeout errors silently — local catalog always covers major locations
    }
  }

  return candidates
}

/**
 * Reverse-geocodes GPS coordinates into a human-readable place label
 * (e.g. "Antananarivo, Mahamasina, Lot II M 23") via OpenStreetMap Nominatim.
 * Returns null on any failure so callers can degrade gracefully.
 */
async function reverseGeocode(lat, lng) {
  if (lat == null || lng == null) return null
  try {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 3000)
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&addressdetails=1&zoom=18`
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { 'User-Agent': 'OMAPI-Portal-LocationLookup/1.0' },
    })
    clearTimeout(timeoutId)
    if (!response.ok) return null

    const data = await response.json()
    const addr = data.address || {}
    const parts = []
    const city = addr.city || addr.town || addr.village || addr.municipality
    if (city) parts.push(city)
    const district = addr.suburb || addr.quarter || addr.city_district || addr.neighbourhood
    if (district && district !== city) parts.push(district)
    if (addr.road) parts.push(addr.road)
    const poi = addr.amenity || addr.shop || addr.building || addr.tourism || addr.office
    if (poi) parts.push(poi)

    if (parts.length > 0) return parts.join(', ')
    if (typeof data.display_name === 'string') {
      return data.display_name.split(',').slice(0, 3).map((s) => s.trim()).join(', ')
    }
    return null
  } catch {
    return null
  }
}

module.exports = {
  GEOGRAPHIC_PLACE_CANDIDATES,
  normalizeLocationText,
  collapseDuplicateLetters,
  checkIfGeographicLocation,
  fetchDynamicLocationCandidates,
  reverseGeocode,
}
