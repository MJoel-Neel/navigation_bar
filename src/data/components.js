import MinimalNavbar from '../components/nav/MinimalNavbar.jsx'
import MinimalNavbarSource from '../components/nav/MinimalNavbar.jsx?raw'
import DarkGlassNavbar from '../components/nav/DarkGlassNavbar.jsx'
import DarkGlassNavbarSource from '../components/nav/DarkGlassNavbar.jsx?raw'
import PillNavbar from '../components/nav/PillNavbar.jsx'
import PillNavbarSource from '../components/nav/PillNavbar.jsx?raw'
import MegaMenuHeader from '../components/nav/MegaMenuHeader.jsx'
import MegaMenuHeaderSource from '../components/nav/MegaMenuHeader.jsx?raw'
import SidebarNav from '../components/nav/SidebarNav.jsx'
import SidebarNavSource from '../components/nav/SidebarNav.jsx?raw'
import BottomTabBar from '../components/nav/BottomTabBar.jsx'
import BottomTabBarSource from '../components/nav/BottomTabBar.jsx?raw'
import FloatingActionNav from '../components/nav/FloatingActionNav.jsx'
import FloatingActionNavSource from '../components/nav/FloatingActionNav.jsx?raw'
import SearchFirstHeader from '../components/nav/SearchFirstHeader.jsx'
import SearchFirstHeaderSource from '../components/nav/SearchFirstHeader.jsx?raw'
import BreadcrumbTabs from '../components/nav/BreadcrumbTabs.jsx'
import BreadcrumbTabsSource from '../components/nav/BreadcrumbTabs.jsx?raw'
import DualSidebarNav from '../components/nav/DualSidebarNav.jsx'
import DualSidebarNavSource from '../components/nav/DualSidebarNav.jsx?raw'

function entry(cfg) {
  return {
    status: 'published',
    responsive: true,
    addedAt: '2026-12-15',
    tags: [],
    usage: [],
    tech: ['React', 'Tailwind CSS'],
    ...cfg,
    files: [{ name: `${cfg.component.name}.jsx`, content: cfg.source }],
  }
}

export const components = [
  entry({
    id: 'minimal-navbar',
    name: 'Minimal Navbar',
    description: 'Navbar supérieure épurée avec liens horizontaux et menu mobile accessible.',
    category: 'Navbar', subcategory: 'Top Navbar',
    tags: ['minimal', 'top', 'responsive', 'accessible'],
    style: 'Minimal', position: 'Top', behavior: 'Dropdown',
    usage: ['Landing Page', 'Portfolio', 'Blog'],
    component: MinimalNavbar, source: MinimalNavbarSource,
  }),
  entry({
    id: 'dark-glass-navbar',
    name: 'Dark Glass Navbar',
    description: 'Navbar sombre en glassmorphism, sticky, avec effet de flou et CTA rouge.',
    category: 'Navbar', subcategory: 'Top Navbar',
    tags: ['dark', 'glassmorphism', 'sticky'],
    style: 'Glassmorphism', position: 'Sticky', behavior: 'Dropdown',
    usage: ['SaaS', 'Landing Page'],
    component: DarkGlassNavbar, source: DarkGlassNavbarSource,
  }),
  entry({
    id: 'pill-navbar',
    name: 'Pill Navbar',
    description: 'Navigation flottante en forme de pilule, centrée, avec indicateur actif.',
    category: 'Navbar', subcategory: 'Floating Navbar',
    tags: ['pill', 'floating', 'centered'],
    style: 'Modern', position: 'Floating', behavior: 'Click',
    usage: ['Portfolio', 'Landing Page'],
    component: PillNavbar, source: PillNavbarSource,
  }),
  entry({
    id: 'mega-menu-header',
    name: 'Mega Menu Header',
    description: 'Header avec mega-menu à vignettes SVG au survol/clic, accessible au clavier.',
    category: 'Mega Menu', subcategory: 'Mega Menu Header',
    tags: ['mega-menu', 'svg', 'dropdown', 'accessible'],
    style: 'Modern', position: 'Top', behavior: 'Click',
    usage: ['Business Website', 'E-commerce'],
    svgHover: true,
    component: MegaMenuHeader, source: MegaMenuHeaderSource,
  }),
  entry({
    id: 'sidebar-nav',
    name: 'Sidebar Nav',
    description: 'Barre latérale de tableau de bord, repliable, avec état actif.',
    category: 'Sidebar', subcategory: 'Left Sidebar Navbar',
    tags: ['sidebar', 'dashboard', 'collapsible'],
    style: 'Modern', position: 'Left', behavior: 'Collapsible',
    usage: ['Dashboard', 'Application Web'],
    component: SidebarNav, source: SidebarNavSource,
  }),
  entry({
    id: 'bottom-tab-bar',
    name: 'Bottom Tab Bar',
    description: 'Barre d’onglets mobile en bas de l’écran, avec état actif.',
    category: 'Mobile Navigation', subcategory: 'Mobile Bottom Navigation',
    tags: ['mobile', 'tabs', 'bottom'],
    style: 'Minimal', position: 'Bottom', behavior: 'Click',
    usage: ['Mobile Application'],
    component: BottomTabBar, source: BottomTabBarSource,
  }),
  entry({
    id: 'floating-action-nav',
    name: 'Floating Action Nav',
    description: 'Bouton flottant avec actions empilées, adapté au mobile et au desktop.',
    category: 'Floating Navigation', subcategory: 'Floating Action Navigation',
    tags: ['floating', 'actions', 'fab'],
    style: 'Modern', position: 'Floating', behavior: 'Click',
    usage: ['Application Web', 'Mobile Application'],
    component: FloatingActionNav, source: FloatingActionNavSource,
  }),
  entry({
    id: 'search-first-header',
    name: 'Search-First Header',
    description: 'Header centré sur la recherche avec barre proéminente.',
    category: 'Header', subcategory: 'Search Header',
    tags: ['search', 'header', 'cta'],
    style: 'Minimal', position: 'Top', behavior: 'Static',
    usage: ['Documentation', 'E-commerce', 'SaaS'],
    component: SearchFirstHeader, source: SearchFirstHeaderSource,
  }),
  entry({
    id: 'breadcrumb-tabs',
    name: 'Breadcrumb + Tabs',
    description: 'Combinaison d’un fil d’Ariane et d’onglets accessibles.',
    category: 'Tab Navigation', subcategory: 'Breadcrumb + Tabs Navigation',
    tags: ['breadcrumb', 'tabs', 'accessible'],
    style: 'Minimal', position: 'Top', behavior: 'Click',
    usage: ['Dashboard', 'Application Web'],
    component: BreadcrumbTabs, source: BreadcrumbTabsSource,
  }),
  entry({
    id: 'dual-sidebar-nav',
    name: 'Dual Sidebar Nav',
    description: 'Barre d’icônes (rail) + panneau de sous-navigation contextuel.',
    category: 'Dashboard Navigation', subcategory: 'Sidebar + Topbar',
    tags: ['sidebar', 'rail', 'dashboard', 'nested'],
    style: 'Modern', position: 'Left', behavior: 'Nested',
    usage: ['Dashboard', 'SaaS'],
    component: DualSidebarNav, source: DualSidebarNavSource,
  }),
]