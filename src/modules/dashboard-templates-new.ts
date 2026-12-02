// Auto-generated dashboard templates
// Generated from public/*.html files

// Import auto-import script for HubSpot incremental sync
import { autoImportScript } from './auto-import-script'
import { PARAMS as REPORT_PARAMS } from './seo-report-engine'

export const home = `<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate">
    <meta http-equiv="Pragma" content="no-cache">
    <meta http-equiv="Expires" content="0">
    <!-- Version: 2025-12-29-teal-fix -->
    <title>TeleMedCare V12.0 - Dashboard Principale</title>
  <link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon-180.png">
  <link rel="manifest" href="/manifest.json">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-title" content="eCura">
  <meta name="theme-color" content="#1d6ab9">
    <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        * { font-family: 'Inter', sans-serif; }
        .gradient-hero { background: linear-gradient(135deg, #1e40af 0%, #3b82f6 50%, #60a5fa 100%); }
        .card-hover { 
            transition: all 0.3s ease;
            cursor: pointer;
        }
        .card-hover:hover { 
            transform: translateY(-8px) scale(1.02); 
            box-shadow: 0 20px 40px rgba(0,0,0,0.15);
        }
        .icon-bounce:hover {
            animation: bounce 0.5s;
        }
        .pulse-dot {
            animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: .5; }
        }
        
        /* 📐 Responsiveness migliorata */
        @media (max-width: 640px) {
            .container { padding-left: 1rem; padding-right: 1rem; }
        }
        @media (min-width: 1536px) {
            .container { max-width: 1400px; }
        }
        
        /* 📊 Layout tabelle migliorato */
        table { border-collapse: separate; border-spacing: 0; }
        .overflow-x-auto { 
            -webkit-overflow-scrolling: touch; 
            scrollbar-width: thin;
        }
        .overflow-x-auto::-webkit-scrollbar {
            height: 6px;
        }
        .overflow-x-auto::-webkit-scrollbar-thumb {
            background-color: rgba(156, 163, 175, 0.5);
            border-radius: 3px;
        }
    </style>
</head>
<body class="bg-gray-50">
    <!-- Header -->
    <header class="gradient-hero text-white shadow-2xl">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-6">
            <div class="flex items-center justify-between">
                <div class="flex items-center space-x-4">
                    <div class="bg-white bg-opacity-20 backdrop-blur p-3 rounded-xl">
                        <i class="fas fa-heartbeat text-4xl"></i>
                    </div>
                    <div>
                        <h1 class="text-3xl font-bold">TeleMedCare V12.0</h1>
                        <p class="text-blue-100">Sistema Modulare Multi-Dashboard</p>
                    </div>
                </div>
                <div class="flex items-center space-x-4">
                    <span class="flex items-center bg-green-500 bg-opacity-30 px-4 py-2 rounded-full">
                        <span class="w-2 h-2 bg-green-400 rounded-full mr-2 pulse-dot"></span>
                        <span class="text-sm font-semibold">Sistema Online</span>
                    </span>
                    <div class="text-right">
                        <p class="text-sm font-medium">Medica GB S.r.l.</p>
                        <p class="text-xs text-blue-100">Milano - ISO 27001</p>
                    </div>
                </div>
            </div>
        </div>
    </header>

    <!-- Hero Stats -->
    <section class="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-8">
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5 lg:gap-6 mb-8">
            <!-- Lead Oggi -->
            <div class="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-xl shadow-lg">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-green-100 text-sm mb-1">Lead Oggi</p>
                        <p class="text-3xl font-bold" id="leadsToday">-</p>
                        <p class="text-xs text-green-100 mt-1">Ultime 24h</p>
                    </div>
                    <i class="fas fa-users text-4xl text-green-200"></i>
                </div>
            </div>

            <!-- Contratti Oggi -->
            <div class="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-xl shadow-lg">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-purple-100 text-sm mb-1">Contratti Oggi</p>
                        <p class="text-3xl font-bold" id="contractsToday">-</p>
                        <p class="text-xs text-purple-100 mt-1">Ultime 24h</p>
                    </div>
                    <i class="fas fa-file-contract text-4xl text-purple-200"></i>
                </div>
            </div>

            <!-- Proforma Oggi -->
            <div class="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-xl shadow-lg">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-blue-100 text-sm mb-1">Proforma Oggi</p>
                        <p class="text-3xl font-bold" id="proformaToday">-</p>
                        <p class="text-xs text-blue-100 mt-1">Ultime 24h</p>
                    </div>
                    <i class="fas fa-file-invoice text-4xl text-blue-200"></i>
                </div>
            </div>

            <!-- Pagamenti Oggi -->
            <div class="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white p-6 rounded-xl shadow-lg">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-white text-sm mb-1">Pagamenti Oggi</p>
                        <p class="text-3xl font-bold" id="paymentsToday">-</p>
                        <p class="text-xs text-white mt-1">Ultime 24h</p>
                    </div>
                    <i class="fas fa-euro-sign text-4xl text-white opacity-80"></i>
                </div>
            </div>

            <!-- Configurazioni Oggi -->
            <div id="boxConfigurazioni" style="background: linear-gradient(135deg, #ea580c 0%, #dc2626 100%) !important;" class="text-white p-6 rounded-xl shadow-lg">
                <div class="flex items-center justify-between">
                    <div>
                        <p style="color: white !important; white-space: nowrap;" class="text-xs mb-1 font-semibold">Configurazioni Oggi</p>
                        <p style="color: white !important;" class="text-3xl font-bold" id="configurationsToday">0</p>
                        <p style="color: white !important;" class="text-xs mt-1 font-medium">Ultime 24h</p>
                    </div>
                    <i style="color: white !important;" class="fas fa-cog text-4xl"></i>
                </div>
            </div>

            <!-- Attivazioni Oggi -->
            <div class="bg-gradient-to-br from-pink-500 to-pink-600 text-white p-6 rounded-xl shadow-lg">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-pink-100 text-sm mb-1">Attivazioni Oggi</p>
                        <p class="text-3xl font-bold" id="activationsToday">-</p>
                        <p class="text-xs text-pink-100 mt-1">Ultime 24h</p>
                    </div>
                    <i class="fas fa-power-off text-4xl text-pink-200"></i>
                </div>
            </div>
        </div>

        <!-- Main Dashboard Cards -->
        <div class="mb-8">
            <h2 class="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <i class="fas fa-th-large text-blue-500 mr-3"></i>
                Dashboard Sistema
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <!-- Dashboard Operativa -->
                <a href="/dashboard" class="bg-white rounded-xl shadow-md card-hover overflow-hidden border-2 border-transparent hover:border-purple-400">
                    <div class="bg-gradient-to-r from-purple-500 to-purple-600 p-6 text-white">
                        <div class="flex items-center justify-between mb-4">
                            <i class="fas fa-chart-line text-5xl"></i>
                            <span class="bg-white bg-opacity-20 px-3 py-1 rounded-full text-xs font-semibold">
                                PRINCIPALE
                            </span>
                        </div>
                        <h3 class="text-xl font-bold mb-2">Dashboard Operativa</h3>
                        <p class="text-purple-100 text-sm">Centro di controllo staff</p>
                    </div>
                    <div class="p-6">
                        <div class="space-y-3">
                            <div class="flex items-center text-sm text-gray-600">
                                <i class="fas fa-check-circle text-green-500 mr-2"></i>
                                KPI e Metriche Real-time
                            </div>
                            <div class="flex items-center text-sm text-gray-600">
                                <i class="fas fa-check-circle text-green-500 mr-2"></i>
                                Grafici Servizi e Piani
                            </div>
                            <div class="flex items-center text-sm text-gray-600">
                                <i class="fas fa-check-circle text-green-500 mr-2"></i>
                                Ultimi Lead Ricevuti
                            </div>
                            <div class="flex items-center text-sm text-gray-600">
                                <i class="fas fa-check-circle text-green-500 mr-2"></i>
                                Auto-refresh 30s
                            </div>
                        </div>
                        <div class="mt-6">
                            <button class="w-full bg-purple-500 hover:bg-purple-600 text-white font-semibold py-3 rounded-lg transition-colors">
                                Accedi <i class="fas fa-arrow-right ml-2"></i>
                            </button>
                        </div>
                    </div>
                </a>

                <!-- Dashboard Leads -->
                <a href="/admin/leads-dashboard" class="bg-white rounded-xl shadow-md card-hover overflow-hidden border-2 border-transparent hover:border-green-400">
                    <div class="bg-gradient-to-r from-green-500 to-green-600 p-6 text-white">
                        <div class="flex items-center justify-between mb-4">
                            <i class="fas fa-users text-5xl"></i>
                            <span class="bg-white bg-opacity-20 px-3 py-1 rounded-full text-xs font-semibold">
                                LEADS
                            </span>
                        </div>
                        <h3 class="text-2xl font-bold mb-2">Dashboard Leads</h3>
                        <p class="text-green-100 text-sm">Analytics e conversioni</p>
                    </div>
                    <div class="p-6">
                        <div class="space-y-3">
                            <div class="flex items-center text-sm text-gray-600">
                                <i class="fas fa-check-circle text-green-500 mr-2"></i>
                                Tasso Conversione Lead
                            </div>
                            <div class="flex items-center text-sm text-gray-600">
                                <i class="fas fa-check-circle text-green-500 mr-2"></i>
                                Breakdown Servizi/Piani
                            </div>
                            <div class="flex items-center text-sm text-gray-600">
                                <i class="fas fa-check-circle text-green-500 mr-2"></i>
                                Statistiche per Canale
                            </div>
                            <div class="flex items-center text-sm text-gray-600">
                                <i class="fas fa-check-circle text-green-500 mr-2"></i>
                                Filtri Avanzati
                            </div>
                        </div>
                        <div class="mt-6">
                            <button class="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition-colors">
                                Accedi <i class="fas fa-arrow-right ml-2"></i>
                            </button>
                        </div>
                    </div>
                </a>

                <!-- Data Dashboard -->
                <a href="/admin/data-dashboard" class="bg-white rounded-xl shadow-md card-hover overflow-hidden border-2 border-transparent hover:border-blue-400">
                    <div class="bg-gradient-to-r from-blue-500 to-blue-600 p-6 text-white">
                        <div class="flex items-center justify-between mb-4">
                            <i class="fas fa-database text-5xl"></i>
                            <span class="bg-white bg-opacity-20 px-3 py-1 rounded-full text-xs font-semibold">
                                ANALYTICS
                            </span>
                        </div>
                        <h3 class="text-2xl font-bold mb-2">Data Dashboard</h3>
                        <p class="text-blue-100 text-sm">KPI e Revenue aziendali</p>
                    </div>
                    <div class="p-6">
                        <div class="space-y-3">
                            <div class="flex items-center text-sm text-gray-600">
                                <i class="fas fa-check-circle text-green-500 mr-2"></i>
                                5 KPI Principali
                            </div>
                            <div class="flex items-center text-sm text-gray-600">
                                <i class="fas fa-check-circle text-green-500 mr-2"></i>
                                Performance per Servizio
                            </div>
                            <div class="flex items-center text-sm text-gray-600">
                                <i class="fas fa-check-circle text-green-500 mr-2"></i>
                                Revenue Tracking
                            </div>
                            <div class="flex items-center text-sm text-gray-600">
                                <i class="fas fa-check-circle text-green-500 mr-2"></i>
                                Contratti Generati
                            </div>
                        </div>
                        <div class="mt-6">
                            <button class="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition-colors">
                                Accedi <i class="fas fa-arrow-right ml-2"></i>
                            </button>
                        </div>
                    </div>
                </a>

                <!-- Workflow Manager -->
                <a href="/admin/workflow-manager" class="bg-white rounded-xl shadow-md card-hover overflow-hidden border-2 border-transparent hover:border-red-400">
                    <div class="bg-gradient-to-r from-red-500 to-red-600 p-6 text-white">
                        <div class="flex items-center justify-between mb-4">
                            <i class="fas fa-diagram-project text-5xl"></i>
                            <span class="bg-white bg-opacity-20 px-3 py-1 rounded-full text-xs font-semibold">
                                WORKFLOW
                            </span>
                        </div>
                        <h3 class="text-2xl font-bold mb-2">Workflow Manager</h3>
                        <p class="text-red-100 text-sm">Gestione eventi manuali</p>
                    </div>
                    <div class="p-6">
                        <div class="space-y-3">
                            <div class="flex items-center text-sm text-gray-600">
                                <i class="fas fa-check-circle text-green-500 mr-2"></i>
                                Workflow Completo 6 Step
                            </div>
                            <div class="flex items-center text-sm text-gray-600">
                                <i class="fas fa-check-circle text-green-500 mr-2"></i>
                                Firma Contratto Manuale
                            </div>
                            <div class="flex items-center text-sm text-gray-600">
                                <i class="fas fa-check-circle text-green-500 mr-2"></i>
                                Pagamento Bonifico
                            </div>
                            <div class="flex items-center text-sm text-gray-600">
                                <i class="fas fa-check-circle text-green-500 mr-2"></i>
                                Monitoraggio Stato Lead
                            </div>
                        </div>
                        <div class="mt-6">
                            <button class="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-lg transition-colors">
                                Accedi <i class="fas fa-arrow-right ml-2"></i>
                            </button>
                        </div>
                    </div>
                </a>
            </div>
        </div>

        <!-- ═══════════════════════════════════════════════════════════
             MARKETING HUB
        ══════════════════════════════════════════════════════════════ -->
        <div class="mb-8">
            <h2 class="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <i class="fas fa-bullhorn text-orange-500 mr-3"></i>
                Marketing Hub
                <span class="ml-3 bg-orange-100 text-orange-600 text-xs font-semibold px-3 py-1 rounded-full">RINNOVATO</span>
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                <!-- Google ADS -->
                <a href="/admin/google-ads" class="bg-white rounded-xl shadow-md card-hover overflow-hidden border-2 border-transparent hover:border-orange-500 group">
                    <div class="p-6 text-white" style="background:linear-gradient(135deg,#E8711A 0%,#D93025 100%)">
                        <div class="flex items-center justify-between mb-4">
                            <i class="fab fa-google text-5xl" style="filter:drop-shadow(0 2px 4px rgba(0,0,0,.3))"></i>
                            <span class="bg-white bg-opacity-25 border border-white border-opacity-40 px-3 py-1 rounded-full text-xs font-bold tracking-wide">
                                ADS
                            </span>
                        </div>
                        <h3 class="text-2xl font-bold mb-1 drop-shadow">Google Ads Studio</h3>
                        <p class="text-orange-100 text-sm font-medium">Bozze, controlli e CSV · sempre in pausa</p>
                    </div>
                    <div class="p-6">
                        <div class="space-y-3">
                            <div class="flex items-center text-sm text-gray-600"><i class="fas fa-check-circle text-green-500 mr-2"></i>Bozze campagna da blog e sitemap</div>
                            <div class="flex items-center text-sm text-gray-600"><i class="fas fa-check-circle text-green-500 mr-2"></i>Controlli su limiti Google, prezzi e claim</div>
                            <div class="flex items-center text-sm text-gray-600"><i class="fas fa-check-circle text-green-500 mr-2"></i>Approvazione tua + CSV per Editor (sempre in pausa)</div>
                            <div class="flex items-center text-sm text-gray-600"><i class="fas fa-check-circle text-green-500 mr-2"></i>Termini di ricerca → negative · mappa Search Console</div>
                        </div>
                        <div class="mt-6">
                            <button class="w-full text-white font-bold py-3 rounded-lg transition-all shadow-md" style="background:linear-gradient(135deg,#E8711A,#D93025)">
                                Accedi <i class="fas fa-arrow-right ml-2"></i>
                            </button>
                        </div>
                    </div>
                </a>

                <!-- META ADS — coming soon -->
                <div class="bg-white rounded-xl shadow-md overflow-hidden border-2 border-dashed border-gray-200 opacity-60">
                    <div class="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white">
                        <div class="flex items-center justify-between mb-4">
                            <i class="fab fa-meta text-5xl"></i>
                            <span class="bg-white bg-opacity-20 px-3 py-1 rounded-full text-xs font-semibold">
                                PROSSIMAMENTE
                            </span>
                        </div>
                        <h3 class="text-2xl font-bold mb-1">META ADS</h3>
                        <p class="text-blue-100 text-sm font-medium">Facebook &amp; Instagram Ads</p>
                    </div>
                    <div class="p-6">
                        <div class="space-y-3">
                            <div class="flex items-center text-sm text-gray-400"><i class="fas fa-clock text-gray-300 mr-2"></i>Generatore audience Facebook</div>
                            <div class="flex items-center text-sm text-gray-400"><i class="fas fa-clock text-gray-300 mr-2"></i>Creazione copy annunci META</div>
                            <div class="flex items-center text-sm text-gray-400"><i class="fas fa-clock text-gray-300 mr-2"></i>Lookalike da lead DB</div>
                            <div class="flex items-center text-sm text-gray-400"><i class="fas fa-clock text-gray-300 mr-2"></i>Performance tracking UTM</div>
                        </div>
                        <div class="mt-6">
                            <button class="w-full bg-gray-100 text-gray-400 font-semibold py-3 rounded-lg cursor-not-allowed" disabled>
                                In Sviluppo <i class="fas fa-hammer ml-2"></i>
                            </button>
                        </div>
                    </div>
                </div>

                <!-- AI MARKETING — ATTIVO -->
                <a href="/admin/ai-marketing" class="bg-white rounded-xl shadow-md card-hover overflow-hidden border-2 border-transparent hover:border-violet-500 group">
                    <div class="p-6 text-white" style="background:linear-gradient(135deg,#7C3AED 0%,#4F46E5 100%)">
                        <div class="flex items-center justify-between mb-4">
                            <i class="fas fa-robot text-5xl" style="filter:drop-shadow(0 2px 4px rgba(0,0,0,.3))"></i>
                            <span class="bg-white bg-opacity-25 border border-white border-opacity-40 px-3 py-1 rounded-full text-xs font-bold tracking-wide">
                                AI
                            </span>
                        </div>
                        <h3 class="text-2xl font-bold mb-1 drop-shadow">AI Marketing &amp; SEO</h3>
                        <p class="text-violet-100 text-sm font-medium">Audit, GEO &amp; FAQ con OpenAI</p>
                    </div>
                    <div class="p-6">
                        <p class="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-3">Dati reali · eCura · Medica GB</p>
                        <div class="space-y-3">
                            <div class="flex items-center text-sm text-gray-600"><i class="fas fa-check-circle text-green-500 mr-2"></i>Audit tecnico delle pagine dalla sitemap</div>
                            <div class="flex items-center text-sm text-gray-600"><i class="fas fa-check-circle text-green-500 mr-2"></i>Prontezza GEO: llms.txt, robots, crawler AI</div>
                            <div class="flex items-center text-sm text-gray-600"><i class="fas fa-check-circle text-green-500 mr-2"></i>Bozze FAQ con OpenAI (solo da testo reale)</div>
                            <div class="flex items-center text-sm text-gray-600"><i class="fas fa-check-circle text-green-500 mr-2"></i>Opportunità da Search Console</div>
                        </div>
                        <div class="mt-6">
                            <button class="w-full text-white font-bold py-3 rounded-lg transition-all shadow-md" style="background:linear-gradient(135deg,#7C3AED,#4F46E5)">
                                Accedi <i class="fas fa-arrow-right ml-2"></i>
                            </button>
                        </div>
                    </div>
                </a>

            </div>
        </div>

        <!-- Servizi eCura -->
        <div class="mb-8">
            <h2 class="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <i class="fas fa-heartbeat text-red-500 mr-3"></i>
                Servizi eCura Disponibili
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <!-- FAMILY -->
                <div class="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
                    <div class="flex items-center justify-between mb-4">
                        <h3 class="text-xl font-bold text-blue-600">eCura FAMILY</h3>
                        <i class="fas fa-home text-2xl text-blue-500"></i>
                    </div>
                    <p class="text-sm text-gray-600 mb-4">Monitoraggio base per la famiglia</p>
                    <div class="space-y-2 mb-4">
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-600">BASE:</span>
                            <span class="font-bold text-green-600">€390/anno</span>
                        </div>
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-600">AVANZATO:</span>
                            <span class="font-bold text-green-600">€690/anno</span>
                        </div>
                    </div>
                    <div class="text-xs text-gray-500">
                        <i class="fas fa-check mr-1"></i>Dispositivo SiDLY CARE<br>
                        <i class="fas fa-check mr-1"></i>incluso SIM e APP per 12 mesi
                    </div>
                </div>

                <!-- PRO -->
                <div class="bg-white rounded-xl shadow-md p-6 border-l-4 border-purple-500">
                    <div class="flex items-center justify-between mb-4">
                        <h3 class="text-xl font-bold text-purple-600">eCura PRO</h3>
                        <i class="fas fa-star text-2xl text-purple-500"></i>
                    </div>
                    <p class="text-sm text-gray-600 mb-4">SiDLY CARE PRO - Protezione avanzata con GPS</p>
                    <div class="space-y-2 mb-4">
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-600">BASE:</span>
                            <span class="font-bold text-green-600">€480/anno</span>
                        </div>
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-600">AVANZATO:</span>
                            <span class="font-bold text-green-600">€840/anno</span>
                        </div>
                    </div>
                    <div class="text-xs text-gray-500">
                        <i class="fas fa-check mr-1"></i>SiDLY CARE PRO Classe IIa<br>
                        <i class="fas fa-check mr-1"></i>Rilevamento cadute + GPS<br>
                        <i class="fas fa-check mr-1"></i>Pulsante SOS geolocalizzato
                    </div>
                </div>

                <!-- PREMIUM -->
                <div class="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
                    <div class="flex items-center justify-between mb-4">
                        <h3 class="text-xl font-bold text-green-600">eCura PREMIUM</h3>
                        <i class="fas fa-crown text-2xl text-green-500"></i>
                    </div>
                    <p class="text-sm text-gray-600 mb-4">SiDLY VITAL CARE - Monitoraggio completo</p>
                    <div class="space-y-2 mb-4">
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-600">BASE:</span>
                            <span class="font-bold text-green-600">€590/anno</span>
                        </div>
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-600">AVANZATO:</span>
                            <span class="font-bold text-green-600">€990/anno</span>
                        </div>
                    </div>
                    <div class="text-xs text-gray-500">
                        <i class="fas fa-check mr-1"></i>SiDLY VITAL CARE Classe IIa<br>
                        <i class="fas fa-check mr-1"></i>Monitoraggio parametri completo<br>
                        <i class="fas fa-check mr-1"></i>Dashboard famiglia premium
                    </div>
                </div>
            </div>
        </div>

        <!-- System Info -->
        <div class="bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-xl shadow-lg p-8">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <h3 class="text-2xl font-bold mb-4">Sistema Integrato</h3>
                    <div class="space-y-2">
                        <p class="flex items-center text-gray-300">
                            <i class="fas fa-check-circle text-green-400 mr-3"></i>
                            Template contratti con 19 placeholder
                        </p>
                        <p class="flex items-center text-gray-300">
                            <i class="fas fa-check-circle text-green-400 mr-3"></i>
                            Prezzi aggiornati da www.ecura.it
                        </p>
                        <p class="flex items-center text-gray-300">
                            <i class="fas fa-check-circle text-green-400 mr-3"></i>
                            Generazione PDF automatica
                        </p>
                        <p class="flex items-center text-gray-300">
                            <i class="fas fa-check-circle text-green-400 mr-3"></i>
                            Invio email con brochure
                        </p>
                        <p class="flex items-center text-gray-300">
                            <i class="fas fa-check-circle text-green-400 mr-3"></i>
                            Dashboard real-time integrate
                        </p>
                    </div>
                </div>
                <div>
                    <h3 class="text-2xl font-bold mb-4">Informazioni Sistema</h3>
                    <div class="space-y-2 text-sm">
                        <div class="flex justify-between border-b border-gray-700 pb-2">
                            <span class="text-gray-400">Versione:</span>
                            <span class="font-mono text-green-400">V12.0 Modular Enterprise</span>
                        </div>
                        <div class="flex justify-between border-b border-gray-700 pb-2">
                            <span class="text-gray-400">Ambiente:</span>
                            <span class="font-mono text-blue-400">Production Ready</span>
                        </div>
                        <div class="flex justify-between border-b border-gray-700 pb-2">
                            <span class="text-gray-400">Database:</span>
                            <span class="font-mono text-purple-400">Cloudflare D1</span>
                        </div>
                        <div class="flex justify-between border-b border-gray-700 pb-2">
                            <span class="text-gray-400">Email Service:</span>
                            <span class="font-mono text-yellow-400">Resend API</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-400">Deployment:</span>
                            <span class="font-mono text-red-400">Cloudflare Workers</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Archivi e Documentazione -->
    <div class="container mx-auto px-6 mb-12">
        <h2 class="text-3xl font-bold text-gray-800 mb-8 text-center">
            <i class="fas fa-archive mr-2 text-amber-600"></i>
            Archivi e Documentazione
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            <!-- Contratti e Proforma Personalizzati -->
            <div class="card-hover bg-white rounded-xl p-6 shadow-lg">
                <div class="text-center">
                    <div class="text-4xl text-amber-500 mb-3 icon-bounce">
                        <i class="fas fa-file-contract"></i>
                    </div>
                    <h3 class="text-lg font-bold text-gray-800 mb-2">Contratti & Proforma</h3>
                    <p class="text-gray-600 text-sm mb-4">Archivio contratti personalizzati e proforma</p>
                    <a href="/admin/contracts" class="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded text-sm transition-colors">
                        <i class="fas fa-folder-open mr-1"></i>Gestisci
                    </a>
                </div>
            </div>

            <!-- Contratti Firmati -->
            <div class="card-hover bg-white rounded-xl p-6 shadow-lg">
                <div class="text-center">
                    <div class="text-4xl text-emerald-500 mb-3 icon-bounce">
                        <i class="fas fa-file-signature"></i>
                    </div>
                    <h3 class="text-lg font-bold text-gray-800 mb-2">Contratti Firmati</h3>
                    <p class="text-gray-600 text-sm mb-4">Archivio contratti definitivi firmati</p>
                    <a href="/admin/signed-contracts" class="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded text-sm transition-colors">
                        <i class="fas fa-certificate mr-1"></i>Visualizza
                    </a>
                </div>
            </div>

            <!-- Documentazione -->
            <div class="card-hover bg-white rounded-xl p-6 shadow-lg">
                <div class="text-center">
                    <div class="text-4xl text-indigo-500 mb-3 icon-bounce">
                        <i class="fas fa-book"></i>
                    </div>
                    <h3 class="text-lg font-bold text-gray-800 mb-2">Documentazione</h3>
                    <p class="text-gray-600 text-sm mb-4">Lettura e modifica documentazione sistema</p>
                    <a href="/admin/docs" class="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded text-sm transition-colors">
                        <i class="fas fa-edit mr-1"></i>Modifica
                    </a>
                </div>
            </div>

            <!-- Template Manager -->
            <div class="card-hover bg-white rounded-xl p-6 shadow-lg">
                <div class="text-center">
                    <div class="text-4xl text-pink-500 mb-3 icon-bounce">
                        <i class="fas fa-layer-group"></i>
                    </div>
                    <h3 class="text-lg font-bold text-gray-800 mb-2">Template Manager</h3>
                    <p class="text-gray-600 text-sm mb-4">Gestione template email e documenti</p>
                    <a href="/template-system" class="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded text-sm transition-colors">
                        <i class="fas fa-palette mr-1"></i>Gestisci
                    </a>
                </div>
            </div>

            <!-- Magazzino DM -->
            <div class="card-hover bg-white rounded-xl p-6 shadow-lg">
                <div class="text-center">
                    <div class="text-4xl text-teal-500 mb-3 icon-bounce">
                        <i class="fas fa-warehouse"></i>
                    </div>
                    <h3 class="text-lg font-bold text-gray-800 mb-2">Magazzino DM</h3>
                    <p class="text-gray-600 text-sm mb-4">Gestione completa dispositivi medici e inventario</p>
                    <a href="/admin/ddt" class="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded text-sm transition-colors">
                        <i class="fas fa-boxes mr-1"></i>Gestisci
                    </a>
                </div>
            </div>
        </div>
    </div>

    <!-- Testing e Sviluppo -->
    <div class="container mx-auto px-6 mb-12">
        <h2 class="text-3xl font-bold text-gray-800 mb-8 text-center">
            <i class="fas fa-flask mr-2 text-red-600"></i>
            Testing e Sviluppo
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <!-- Testing Dashboard -->
            <div class="card-hover bg-white rounded-xl p-6 shadow-lg">
                <div class="text-center">
                    <div class="text-5xl text-red-500 mb-4 icon-bounce">
                        <i class="fas fa-bug"></i>
                    </div>
                    <h3 class="text-xl font-bold text-gray-800 mb-2">Testing Dashboard</h3>
                    <p class="text-gray-600 mb-4">Test funzionali e stress test automatizzati</p>
                    <a href="/admin/testing-dashboard" class="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg transition-colors">
                        <i class="fas fa-play mr-2"></i>Avvia Test
                    </a>
                </div>
            </div>

            <!-- Email Testing -->
            <div class="card-hover bg-white rounded-xl p-6 shadow-lg">
                <div class="text-center">
                    <div class="text-5xl text-orange-500 mb-4 icon-bounce">
                        <i class="fas fa-envelope"></i>
                    </div>
                    <h3 class="text-xl font-bold text-gray-800 mb-2">Email Testing</h3>
                    <p class="text-gray-600 mb-4">Test template email e invio messaggi</p>
                    <a href="/email-test" class="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg transition-colors">
                        <i class="fas fa-paper-plane mr-2"></i>Test Email
                    </a>
                </div>
            </div>

            <!-- Contract Testing -->
            <div class="card-hover bg-white rounded-xl p-6 shadow-lg">
                <div class="text-center">
                    <div class="text-5xl text-teal-500 mb-4 icon-bounce">
                        <i class="fas fa-file-pdf"></i>
                    </div>
                    <h3 class="text-xl font-bold text-gray-800 mb-2">Contract Testing</h3>
                    <p class="text-gray-600 mb-4">Test generazione contratti PDF</p>
                    <a href="/contract-test" class="bg-teal-500 hover:bg-teal-600 text-white px-6 py-2 rounded-lg transition-colors">
                        <i class="fas fa-file-alt mr-2"></i>Test PDF
                    </a>
                </div>
            </div>
        </div>
    </div>

            <!-- Sezione Dispositivi e Sistema -->
            <div class="mb-12">
                <h2 class="text-3xl font-bold text-gray-800 mb-8 text-center">
                    <i class="fas fa-microchip mr-2 text-cyan-600"></i>
                    Dispositivi e Sistema
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <!-- Device Management -->
            <div class="card-hover bg-white rounded-xl p-6 shadow-lg">
                <div class="text-center">
                    <div class="text-5xl text-cyan-500 mb-4 icon-bounce">
                        <i class="fas fa-mobile-alt"></i>
                    </div>
                    <h3 class="text-xl font-bold text-gray-800 mb-2">Gestione Dispositivi</h3>
                    <p class="text-gray-600 mb-4">Registrazione e monitoring dispositivi SiDLY</p>
                    <a href="/admin/devices" class="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-2 rounded-lg transition-colors">
                        <i class="fas fa-cogs mr-2"></i>Gestisci
                    </a>
                </div>
            </div>

            <!-- Gestione DDT -->
            <div class="card-hover bg-white rounded-xl p-6 shadow-lg">
                <div class="text-center">
                    <div class="text-5xl text-teal-500 mb-4 icon-bounce">
                        <i class="fas fa-truck"></i>
                    </div>
                    <h3 class="text-xl font-bold text-gray-800 mb-2">Gestione DDT</h3>
                    <p class="text-gray-600 mb-4">Lista spedizioni e documenti di trasporto</p>
                    <a href="/admin/ddt" class="bg-teal-500 hover:bg-teal-600 text-white px-6 py-2 rounded-lg transition-colors">
                        <i class="fas fa-list mr-2"></i>Visualizza
                    </a>
                </div>
            </div>

            <!-- System Status -->
            <div class="card-hover bg-white rounded-xl p-6 shadow-lg">
                <div class="text-center">
                    <div class="text-5xl text-gray-500 mb-4 icon-bounce">
                        <i class="fas fa-server"></i>
                    </div>
                    <h3 class="text-xl font-bold text-gray-800 mb-2">System Status</h3>
                    <p class="text-gray-600 mb-4">Monitoraggio stato sistema e API</p>
                    <a href="/admin/system-status" class="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg transition-colors">
                        <i class="fas fa-heartbeat mr-2"></i>System Status
                    </a>
                </div>
            </div>

            <!-- Sistema Backup -->
            <div class="card-hover bg-white rounded-xl p-6 shadow-lg">
                <div class="text-center">
                    <div class="text-5xl text-green-500 mb-4 icon-bounce">
                        <i class="fas fa-cloud-download-alt"></i>
                    </div>
                    <h3 class="text-xl font-bold text-gray-800 mb-2">Sistema Backup</h3>
                    <p class="text-gray-600 mb-4">Backup automatico TEST/STAGING/PRODUZIONE</p>
                    <a href="/admin/backup-system" class="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition-colors">
                        <i class="fas fa-save mr-2"></i>Gestisci
                    </a>
                </div>
                </div>
            </div>

        </div>

        <!-- Footer -->
        <div class="bg-gray-800 text-white py-6 mt-16">
            <div class="container mx-auto px-6 text-center">
                <p class="text-lg">
                    <i class="fas fa-shield-alt mr-2 text-blue-400"></i>
                    TeleMedCare V12.0 Enterprise - Sistema Completo di TeleAssistenza
                </p>
                <p class="text-gray-400 mt-2">
                    Ambiente: <span class="text-green-400 font-semibold">Development</span> | 
                    Versione: <span class="text-blue-400 font-semibold">V12.0-Modular-Enterprise</span> |
                    Status: <span class="text-green-400 font-semibold">🟢 Online</span>
                </p>
            </div>
        </div>

        <script>
            // Helper function to escape single quotes in strings to prevent syntax errors
            function escapeQuotes(str) {
                if (!str) return '';
                return String(str).replace(/'/g, "\\'");
            }
            
            // Effetto hover animato per le cards
            document.querySelectorAll('.card-hover').forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-8px) scale(1.02)';
                });
                card.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0) scale(1)';
                });
            });

            // Controllo status in tempo reale
            async function checkSystemStatus() {
                try {
                    const response = await fetch('/api/system/status');
                    const status = await response.json();
                    console.log('System Status:', status);
                } catch (error) {
                    console.log('Status check failed:', error);
                }
            }
            
            // Check status solo al load — NON in polling (ogni call = row reads D1)
            checkSystemStatus();
            
            // Load stats on page load (manteniamo per compatibilità)
            async function loadStats() {
            try {
                const response = await fetch('/api/data/stats');
                const stats = await response.json();
                
                // Lead Oggi
                if (stats.leadsToday !== undefined) {
                    document.getElementById('leadsToday').textContent = stats.leadsToday;
                }
                
                // Contratti Oggi
                if (stats.contractsToday !== undefined) {
                    document.getElementById('contractsToday').textContent = stats.contractsToday;
                } else if (stats.totalContracts !== undefined) {
                    // Fallback per compatibilità
                    document.getElementById('contractsToday').textContent = stats.totalContracts;
                }
                
                // Proforma Oggi
                if (stats.proformaToday !== undefined) {
                    document.getElementById('proformaToday').textContent = stats.proformaToday;
                }
                
                // Pagamenti Oggi
                if (stats.paymentsToday !== undefined) {
                    document.getElementById('paymentsToday').textContent = stats.paymentsToday;
                }
                
                // Configurazioni Oggi
                if (stats.configurationsToday !== undefined) {
                    document.getElementById('configurationsToday').textContent = stats.configurationsToday;
                }
                
                // Attivazioni Oggi
                if (stats.activationsToday !== undefined) {
                    document.getElementById('activationsToday').textContent = stats.activationsToday;
                }
            } catch (error) {
                console.log('Stats not yet available');
                // Set tutti a 0 in caso di errore
                document.getElementById('leadsToday').textContent = '0';
                document.getElementById('contractsToday').textContent = '0';
                document.getElementById('proformaToday').textContent = '0';
                document.getElementById('paymentsToday').textContent = '0';
                document.getElementById('configurationsToday').textContent = '0';
                document.getElementById('activationsToday').textContent = '0';
            }
        }

        loadStats();
    </script>
</body>
</html>
`

export const dashboard = `<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard Operativa - TeleMedCare V12.0</title>
  <link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon-180.png">
  <link rel="manifest" href="/manifest.json">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-title" content="eCura">
  <meta name="theme-color" content="#1d6ab9">
    <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        * { font-family: 'Inter', sans-serif; }
        .gradient-bg { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }
        .card-hover { transition: all 0.3s ease; }
        .card-hover:hover { transform: translateY(-2px); box-shadow: 0 10px 25px rgba(0,0,0,0.1); }
        .status-badge {
            display: inline-block;
            padding: 4px 12px;
            border-radius: 12px;
            font-size: 12px;
            font-weight: 600;
        }
        .status-sent { background: #dcfce7; color: #16a34a; }
        .status-pending { background: #fef3c7; color: #ca8a04; }
        .status-error { background: #fee2e2; color: #dc2626; }
        .refresh-btn {
            animation: rotate 1s linear infinite;
            animation-play-state: paused;
        }
        .refresh-btn.rotating {
            animation-play-state: running;
        }
        @keyframes rotate {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
    </style>
</head>
<body class="bg-gray-50">
    <!-- Header -->
    <header class="gradient-bg text-white shadow-lg">
        <div class="container mx-auto px-6 py-4">
            <div class="flex items-center justify-between">
                <div class="flex items-center space-x-4">
                    <i class="fas fa-chart-line text-3xl"></i>
                    <div>
                        <h1 class="text-2xl font-bold">Dashboard Operativa</h1>
                        <p class="text-purple-100">Centro di controllo staff - TeleMedCare V12.0</p>
                    </div>
                </div>
                <div class="flex space-x-4">
                    <a href="/" class="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg transition-all">
                        <i class="fas fa-home mr-2"></i>Home
                    </a>
                    <a href="/admin/leads-dashboard" class="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg transition-all">
                        <i class="fas fa-users mr-2"></i>Leads
                    </a>
                    <button onclick="refreshData()" class="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg transition-all">
                        <i class="fas fa-sync-alt mr-2 refresh-btn" id="refreshIcon"></i>Aggiorna
                    </button>
                </div>
            </div>
        </div>
    </header>

    <div class="container mx-auto px-2 sm:px-3 lg:px-4 xl:px-6 py-8" style="max-width: 98%;">
        <!-- KPI Cards -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div class="bg-white p-6 rounded-xl shadow-sm card-hover border-l-4 border-blue-500">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-gray-600 text-sm mb-1">Lead Totali</p>
                        <p class="text-3xl font-bold text-blue-600" id="totalLeads">-</p>
                        <p class="text-xs text-gray-500 mt-1">Ultimi 30 giorni</p>
                    </div>
                    <i class="fas fa-users text-3xl text-blue-500"></i>
                </div>
            </div>

            <div class="bg-white p-6 rounded-xl shadow-sm card-hover border-l-4 border-green-500">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-gray-600 text-sm mb-1">Contratti Inviati</p>
                        <p class="text-3xl font-bold text-green-600" id="contractsSent">-</p>
                        <p class="text-xs text-gray-500 mt-1">Ultimi 30 giorni</p>
                    </div>
                    <i class="fas fa-file-contract text-3xl text-green-500"></i>
                </div>
            </div>

            <div class="bg-white p-6 rounded-xl shadow-sm card-hover border-l-4 border-purple-500">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-gray-600 text-sm mb-1">Email Inviate</p>
                        <p class="text-3xl font-bold text-purple-600" id="emailsSent">-</p>
                        <p class="text-xs text-gray-500 mt-1">Ultimi 30 giorni</p>
                    </div>
                    <i class="fas fa-envelope text-3xl text-purple-500"></i>
                </div>
            </div>

            <div class="bg-white p-6 rounded-xl shadow-sm card-hover border-l-4 border-orange-500">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-gray-600 text-sm mb-1">Servizio Più Richiesto</p>
                        <p class="text-xl font-bold text-orange-600" id="topService">-</p>
                        <p class="text-xs text-gray-500 mt-1">Questo mese</p>
                    </div>
                    <i class="fas fa-star text-3xl text-orange-500"></i>
                </div>
            </div>
        </div>

        <!-- ══════════ SEO REPORT CARD ══════════ -->
        <div class="bg-gradient-to-r from-indigo-600 to-emerald-600 p-1 rounded-xl shadow-md mb-8">
          <div class="bg-white rounded-xl p-5">
            <div class="flex items-center justify-between mb-1">
              <h3 class="text-lg font-bold text-gray-800">
                <i class="fas fa-chart-line mr-2 text-indigo-600"></i>Analytics &amp; Report SEO
              </h3>
              <span class="text-xs text-gray-500" id="reportPeriodoLabel"></span>
            </div>
            <p class="text-xs text-gray-500 mb-4">Entrambi i report chiedono i dati fino a <strong>ieri</strong>. GA4 e CRM si fermano all'ultimo giorno consolidato (lag ${REPORT_PARAMS.ga4LagDays} giorni), Search Console al suo ultimo giorno completo (dati freschi: al più ieri; se Google non lo indica, ripiego sui dati definitivi con lag ${REPORT_PARAMS.gscLagDays} giorni): le date effettive sono nell'etichetta qui sopra e nella riga «Periodo» del report.</p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <!-- Pulsante A: genera report dal 9/8 ad oggi (periodo fisso campagna) -->
              <button onclick="generaReportPeriodo()"
                 id="btnReportPeriodo"
                 class="flex items-center gap-4 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-4 rounded-xl font-semibold transition-all shadow-sm hover:shadow-md">
                <span class="text-3xl" id="reportPeriodoIcon">📊</span>
                <div class="text-left">
                  <div class="font-bold text-base">Report SEO 9/8 → Ieri</div>
                  <div class="text-xs text-indigo-200 mt-0.5">Genera live con GA4 + CRM · periodo campagna</div>
                </div>
              </button>
              <!-- Pulsante B: report rolling 30 giorni -->
              <button onclick="generaEApriReportLive()"
                 id="btnReportLive"
                 class="flex items-center gap-4 text-white px-5 py-4 rounded-xl font-semibold transition-all shadow-sm hover:shadow-md"
                 style="background-color: #059669 !important; color: #ffffff !important;">
                <span class="text-3xl" id="reportLiveIcon">🌐</span>
                <div class="text-left">
                  <div class="font-bold text-base" style="color: #ffffff !important;">Report Live 30 gg rolling</div>
                  <div class="text-xs mt-0.5" style="color: #a7f3d0 !important;">Genera live · finestra mobile ultimi 30 giorni</div>
                </div>
              </button>
            </div>
            <!-- feedback generazione -->
            <div id="reportLiveResult" class="hidden mt-3 p-3 bg-indigo-50 border border-indigo-200 rounded-lg text-sm text-indigo-800">
              <i class="fas fa-spinner fa-spin mr-1" id="reportLiveSpinner"></i>
              <span id="reportLiveMsg">Connessione in corso…</span>
            </div>
          </div>
        </div>

        <!-- Import API Buttons per Canale -->
        <div class="bg-white p-6 rounded-xl shadow-sm mb-8">
            <h3 class="text-lg font-bold text-gray-800 mb-4">
                <i class="fas fa-download mr-2 text-blue-600"></i>Import Lead da Canali
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                <button onclick="importFromExcel()" class="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition-all shadow-sm hover:shadow-md" title="Import da Google Sheets eCura (backup HubSpot)">
                    <i class="fab fa-google mr-2"></i>GSheet eCura
                </button>
                <button onclick="importFromIrbema()" class="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition-all shadow-sm hover:shadow-md">
                    <i class="fas fa-building mr-2"></i>Irbema
                </button>
                <button onclick="importFromAON()" class="bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold transition-all shadow-sm hover:shadow-md">
                    <i class="fas fa-handshake mr-2"></i>AON
                </button>
                <button onclick="importFromDoubleYou()" class="bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-lg font-semibold transition-all shadow-sm hover:shadow-md" style="color: white !important; background-color: #db2777 !important;">
                    <i class="fas fa-chart-line mr-2"></i>DoubleYou
                </button>
            </div>
        </div>

        <!-- Settings: Switch ON/OFF - TUTTI E 4 GLI SWITCH SEMPRE VISIBILI -->
        <div class="bg-white p-6 rounded-xl shadow-sm mb-8">
            <h3 class="text-lg font-bold text-gray-800 mb-4">
                <i class="fas fa-cog mr-2 text-purple-600"></i>Impostazioni Sistema
                <span class="ml-3 text-sm text-gray-500">(4 configurazioni attive)</span>
            </h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <!-- 1. Import Automatico HubSpot -->
                <div class="p-4 bg-blue-50 rounded-lg border-2 border-blue-200 hover:border-blue-400 transition-all">
                    <div class="flex items-center mb-2">
                        <span class="text-2xl mr-2">🔄</span>
                        <h4 class="font-semibold text-gray-800">Import Auto HubSpot</h4>
                    </div>
                    <p class="text-xs text-gray-600 mb-3">Import automatico giornaliero da HubSpot</p>
                    <select id="selectHubspotAuto" class="w-full px-3 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 font-medium" onchange="updateSetting('hubspot_auto_import_enabled', this.value)">
                        <option value="false">❌ OFF - Disattivato</option>
                        <option value="true">✅ ON - Attivo</option>
                    </select>
                </div>
                
                <!-- 2. Email Automatiche Lead -->
                <div class="p-4 bg-green-50 rounded-lg border-2 border-green-200 hover:border-green-400 transition-all">
                    <div class="flex items-center mb-2">
                        <span class="text-2xl mr-2">📧</span>
                        <h4 class="font-semibold text-gray-800">Email Automatiche Lead</h4>
                    </div>
                    <p class="text-xs text-gray-600 mb-3">Email brochure, contratto, reminder ai lead</p>
                    <select id="selectLeadEmails" class="w-full px-3 py-2 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500 font-medium" onchange="updateSetting('lead_email_notifications_enabled', this.value)">
                        <option value="false">❌ OFF - Disattivato</option>
                        <option value="true">✅ ON - Attivo</option>
                    </select>
                </div>

                <!-- 3. Notifiche Email Admin -->
                <div class="p-4 bg-purple-50 rounded-lg border-2 border-purple-200 hover:border-purple-400 transition-all">
                    <div class="flex items-center mb-2">
                        <span class="text-2xl mr-2">🔔</span>
                        <h4 class="font-semibold text-gray-800">Notifiche Email Admin</h4>
                    </div>
                    <p class="text-xs text-gray-600 mb-3">Abilita notifiche email a info@ecura.it</p>
                    <select id="selectAdminEmails" class="w-full px-3 py-2 border border-purple-300 rounded-lg focus:ring-2 focus:ring-purple-500 font-medium" onchange="updateSetting('admin_email_notifications_enabled', this.value)">
                        <option value="false">❌ OFF - Disattivato</option>
                        <option value="true">✅ ON - Attivo</option>
                    </select>
                </div>

                <!-- 4. Reminder Automatici Completamento -->
                <div class="p-4 bg-orange-50 rounded-lg border-2 border-orange-200 hover:border-orange-400 transition-all">
                    <div class="flex items-center mb-2">
                        <span class="text-2xl mr-2">⏰</span>
                        <h4 class="font-semibold text-gray-800">Reminder Completamento</h4>
                    </div>
                    <p class="text-xs text-gray-600 mb-3">Reminder automatici per dati mancanti</p>
                    <select id="selectReminderCompletion" class="w-full px-3 py-2 border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 font-medium" onchange="updateSetting('reminder_completion_enabled', this.value)">
                        <option value="false">❌ OFF - Disattivato</option>
                        <option value="true">✅ ON - Attivo</option>
                    </select>
                </div>
            </div>
        </div>

        <!-- ═══════════════════════════════════════════════════════════════
             GESTIONE CODICI SCONTO
        ═══════════════════════════════════════════════════════════════ -->
        <div class="bg-white p-6 rounded-xl shadow-sm mb-8">
            <div class="flex items-center justify-between mb-4">
                <h3 class="text-lg font-bold text-gray-800">
                    <i class="fas fa-tag mr-2 text-orange-500"></i>Codici Sconto
                </h3>
                <button onclick="apriFormNuovoCodice()" 
                        style="background:#f97316;color:#ffffff;padding:8px 16px;font-size:14px;font-weight:600;border-radius:8px;border:none;cursor:pointer;box-shadow:0 1px 3px rgba(0,0,0,.15);"
                        onmouseover="this.style.background='#ea6c0a'" onmouseout="this.style.background='#f97316'">
                    + Nuovo Codice
                </button>
            </div>

            <!-- Tabella codici -->
            <div class="overflow-x-auto">
                <table class="w-full text-sm">
                    <thead>
                        <tr class="bg-gray-50 text-gray-600 text-xs uppercase">
                            <th class="px-3 py-2 text-left">Codice</th>
                            <th class="px-3 py-2 text-left">Descrizione</th>
                            <th class="px-3 py-2 text-left">Tipo</th>
                            <th class="px-3 py-2 text-left">Valore</th>
                            <th class="px-3 py-2 text-left">Sorgente</th>
                            <th class="px-3 py-2 text-left">Scadenza</th>
                            <th class="px-3 py-2 text-left">Utilizzi</th>
                            <th class="px-3 py-2 text-left">Stato</th>
                            <th class="px-3 py-2 text-left">Azioni</th>
                        </tr>
                    </thead>
                    <tbody id="discountCodesTableBody">
                        <tr>
                            <td colspan="9" class="px-3 py-6 text-center text-gray-400">
                                <i class="fas fa-spinner fa-spin mr-2"></i>Caricamento...
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- Modal nuovo/modifica codice sconto -->
        <div id="discountModal" class="fixed inset-0 bg-black bg-opacity-50 z-50 hidden flex items-center justify-center p-4">
            <div class="bg-white rounded-xl shadow-2xl w-full max-w-lg">
                <div class="flex items-center justify-between p-5 border-b">
                    <h3 class="text-lg font-bold text-gray-800" id="discountModalTitle">Nuovo Codice Sconto</h3>
                    <button onclick="chiudiDiscountModal()" class="text-gray-400 hover:text-gray-600 text-2xl leading-none">&times;</button>
                </div>
                <div class="p-5 space-y-4">
                    <input type="hidden" id="discountModalMode" value="create">
                    <input type="hidden" id="discountModalCodiceOriginal" value="">

                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="block text-xs font-semibold text-gray-600 mb-1">Codice *</label>
                            <input id="dcCodice" type="text" placeholder="es. ESTATE2026"
                                   class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-400 uppercase"
                                   oninput="this.value=this.value.toUpperCase()" autocorrect="off" spellcheck="false">
                        </div>
                        <div>
                            <label class="block text-xs font-semibold text-gray-600 mb-1">Tipo *</label>
                            <select id="dcTipo" class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-400">
                                <option value="PERCENTUALE">% Percentuale</option>
                                <option value="FISSO">€ Fisso</option>
                            </select>
                        </div>
                    </div>

                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="block text-xs font-semibold text-gray-600 mb-1">Valore *</label>
                            <input id="dcValore" type="number" min="0" step="0.01" placeholder="es. 10"
                                   class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-400">
                        </div>
                        <div>
                            <label class="block text-xs font-semibold text-gray-600 mb-1">Sorgente</label>
                            <select id="dcSorgente" class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-400">
                                <option value="MANUALE">MANUALE</option>
                                <option value="PROMOZIONE">PROMOZIONE</option>
                                <option value="CANALE">CANALE</option>
                                <option value="FORM">FORM</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label class="block text-xs font-semibold text-gray-600 mb-1">Descrizione</label>
                        <input id="dcDescrizione" type="text" placeholder="es. Promo estate 2026"
                               class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-400">
                    </div>

                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="block text-xs font-semibold text-gray-600 mb-1">Scadenza (opzionale)</label>
                            <input id="dcScadenza" type="date"
                                   class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-400">
                        </div>
                        <div>
                            <label class="block text-xs font-semibold text-gray-600 mb-1">Max utilizzi (vuoto = ∞)</label>
                            <input id="dcUtilizziMax" type="number" min="1" placeholder="illimitato"
                                   class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-400">
                        </div>
                    </div>

                    <div id="dcErrorMsg" class="text-red-600 text-sm hidden"></div>
                </div>
                <div style="display:flex;gap:12px;padding:20px;border-top:1px solid #e5e7eb;justify-content:flex-end;">
                    <button onclick="chiudiDiscountModal()" 
                            style="padding:8px 16px;background:#f3f4f6;color:#374151;font-size:14px;font-weight:500;border-radius:8px;border:1px solid #d1d5db;cursor:pointer;"
                            onmouseover="this.style.background='#e5e7eb'" onmouseout="this.style.background='#f3f4f6'">
                        Annulla
                    </button>
                    <button onclick="salvaDiscountCode()" 
                            style="padding:8px 16px;background:#f97316;color:#ffffff;font-size:14px;font-weight:600;border-radius:8px;border:none;cursor:pointer;box-shadow:0 1px 3px rgba(0,0,0,.15);"
                            onmouseover="this.style.background='#ea6c0a'" onmouseout="this.style.background='#f97316'">
                        Salva
                    </button>
                </div>
            </div>
        </div>

        <!-- Script Gestione Sconti -->
        <script>
            // ─── Carica tabella codici sconto ─────────────────────────────
            async function loadDiscountCodes() {
                try {
                    const r = await fetch('/api/discount-codes', { credentials: 'include' });
                    const d = await r.json();
                    const tbody = document.getElementById('discountCodesTableBody');
                    if (!d.success || !d.codes || d.codes.length === 0) {
                        tbody.innerHTML = '<tr><td colspan="9" class="px-3 py-6 text-center text-gray-400">Nessun codice sconto</td></tr>';
                        return;
                    }
                    tbody.innerHTML = d.codes.map(c => {
                        const attivo = c.attivo == 1;
                        const scaduto = c.data_scadenza && new Date(c.data_scadenza) < new Date();
                        const esaurito = c.utilizzi_max && c.utilizzi_count >= c.utilizzi_max;
                        let stato = attivo && !scaduto && !esaurito
                            ? '<span class="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full font-semibold">✅ Attivo</span>'
                            : scaduto
                                ? '<span class="px-2 py-0.5 bg-gray-100 text-gray-500 text-xs rounded-full">⏰ Scaduto</span>'
                                : esaurito
                                    ? '<span class="px-2 py-0.5 bg-red-100 text-red-600 text-xs rounded-full">🚫 Esaurito</span>'
                                    : '<span class="px-2 py-0.5 bg-gray-100 text-gray-500 text-xs rounded-full">⛔ Disattivo</span>';
                        const valore = c.tipo === 'PERCENTUALE' ? c.valore + '%' : '€' + c.valore;
                        const scadenza = c.data_scadenza ? c.data_scadenza : '∞';
                        const utilizzi = c.utilizzi_max ? c.utilizzi_count + ' / ' + c.utilizzi_max : c.utilizzi_count + ' / ∞';
                        const sorgenteColor = {
                            CANALE: 'bg-blue-100 text-blue-700',
                            PROMOZIONE: 'bg-purple-100 text-purple-700',
                            MANUALE: 'bg-yellow-100 text-yellow-700',
                            FORM: 'bg-teal-100 text-teal-700'
                        }[c.sorgente] || 'bg-gray-100 text-gray-700';
                        return \`<tr class="border-b border-gray-100 hover:bg-gray-50">
                            <td class="px-3 py-2 font-mono font-bold text-gray-800">\${c.codice}</td>
                            <td class="px-3 py-2 text-gray-600 max-w-xs truncate">\${c.descrizione || '-'}</td>
                            <td class="px-3 py-2 text-gray-600">\${c.tipo}</td>
                            <td class="px-3 py-2 font-bold text-orange-600">\${valore}</td>
                            <td class="px-3 py-2"><span class="px-2 py-0.5 text-xs rounded-full font-medium \${sorgenteColor}">\${c.sorgente}</span></td>
                            <td class="px-3 py-2 text-gray-500 text-xs">\${scadenza}</td>
                            <td class="px-3 py-2 text-gray-500 text-xs">\${utilizzi}</td>
                            <td class="px-3 py-2">\${stato}</td>
                            <td class="px-3 py-2">
                                <div class="flex gap-1">
                                    <button onclick="modificaCodice('\${c.codice}')" 
                                            class="px-2 py-1 bg-blue-100 hover:bg-blue-200 text-blue-700 text-xs rounded transition" title="Modifica">✏️</button>
                                    <button onclick="toggleCodice('\${c.codice}', \${attivo ? 0 : 1})"
                                            class="px-2 py-1 \${attivo ? 'bg-red-100 hover:bg-red-200 text-red-700' : 'bg-green-100 hover:bg-green-200 text-green-700'} text-xs rounded transition"
                                            title="\${attivo ? 'Disattiva' : 'Attiva'}">\${attivo ? '⛔' : '✅'}</button>
                                </div>
                            </td>
                        </tr>\`;
                    }).join('');
                } catch(e) {
                    document.getElementById('discountCodesTableBody').innerHTML =
                        '<tr><td colspan="9" class="px-3 py-4 text-center text-red-500">Errore caricamento: ' + e.message + '</td></tr>';
                }
            }

            // ─── Apri modal nuovo codice ──────────────────────────────────
            function apriFormNuovoCodice() {
                document.getElementById('discountModalTitle').textContent = 'Nuovo Codice Sconto';
                document.getElementById('discountModalMode').value = 'create';
                document.getElementById('discountModalCodiceOriginal').value = '';
                document.getElementById('dcCodice').value = '';
                document.getElementById('dcCodice').disabled = false;
                document.getElementById('dcTipo').value = 'PERCENTUALE';
                document.getElementById('dcValore').value = '';
                document.getElementById('dcSorgente').value = 'MANUALE';
                document.getElementById('dcDescrizione').value = '';
                document.getElementById('dcScadenza').value = '';
                document.getElementById('dcUtilizziMax').value = '';
                document.getElementById('dcErrorMsg').classList.add('hidden');
                document.getElementById('discountModal').classList.remove('hidden');
            }

            // ─── Apri modal modifica codice ───────────────────────────────
            function modificaCodice(codice) {
                // Trova il codice nei dati già caricati
                fetch('/api/discount-codes', { credentials: 'include' })
                    .then(r => r.json())
                    .then(d => {
                        const c = d.codes.find(x => x.codice === codice);
                        if (!c) return alert('Codice non trovato');
                        document.getElementById('discountModalTitle').textContent = 'Modifica: ' + c.codice;
                        document.getElementById('discountModalMode').value = 'edit';
                        document.getElementById('discountModalCodiceOriginal').value = c.codice;
                        document.getElementById('dcCodice').value = c.codice;
                        document.getElementById('dcCodice').disabled = true;
                        document.getElementById('dcTipo').value = c.tipo;
                        document.getElementById('dcValore').value = c.valore;
                        document.getElementById('dcSorgente').value = c.sorgente;
                        document.getElementById('dcDescrizione').value = c.descrizione || '';
                        document.getElementById('dcScadenza').value = c.data_scadenza || '';
                        document.getElementById('dcUtilizziMax').value = c.utilizzi_max || '';
                        document.getElementById('dcErrorMsg').classList.add('hidden');
                        document.getElementById('discountModal').classList.remove('hidden');
                    });
            }

            // ─── Salva (crea o modifica) ──────────────────────────────────
            async function salvaDiscountCode() {
                const mode   = document.getElementById('discountModalMode').value;
                const codice = document.getElementById('dcCodice').value.trim().toUpperCase();
                const tipo   = document.getElementById('dcTipo').value;
                const valore = parseFloat(document.getElementById('dcValore').value);
                const sorgente  = document.getElementById('dcSorgente').value;
                const descrizione  = document.getElementById('dcDescrizione').value.trim();
                const scadenza     = document.getElementById('dcScadenza').value;
                const utilizziMax  = document.getElementById('dcUtilizziMax').value;
                const errEl = document.getElementById('dcErrorMsg');

                if (!codice) { errEl.textContent = 'Il codice è obbligatorio'; errEl.classList.remove('hidden'); return; }
                if (isNaN(valore) || valore <= 0) { errEl.textContent = 'Inserisci un valore valido maggiore di 0'; errEl.classList.remove('hidden'); return; }
                errEl.classList.add('hidden');

                const payload = {
                    codice, tipo, valore, sorgente,
                    descrizione: descrizione || null,
                    data_scadenza: scadenza || null,
                    utilizzi_max: utilizziMax ? parseInt(utilizziMax) : null
                };

                try {
                    let r;
                    if (mode === 'create') {
                        r = await fetch('/api/discount-codes', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            credentials: 'include',
                            body: JSON.stringify(payload)
                        });
                    } else {
                        const codiceOrig = document.getElementById('discountModalCodiceOriginal').value;
                        r = await fetch('/api/discount-codes/' + codiceOrig, {
                            method: 'PUT',
                            headers: { 'Content-Type': 'application/json' },
                            credentials: 'include',
                            body: JSON.stringify(payload)
                        });
                    }
                    const res = await r.json();
                    if (res.success) {
                        chiudiDiscountModal();
                        loadDiscountCodes();
                    } else {
                        errEl.textContent = res.error || 'Errore salvataggio';
                        errEl.classList.remove('hidden');
                    }
                } catch(e) {
                    errEl.textContent = 'Errore di rete: ' + e.message;
                    errEl.classList.remove('hidden');
                }
            }

            // ─── Attiva / Disattiva codice ────────────────────────────────
            async function toggleCodice(codice, nuovoAttivo) {
                const azione = nuovoAttivo ? 'attivare' : 'disattivare';
                if (!confirm('Vuoi ' + azione + ' il codice ' + codice + '?')) return;
                try {
                    const r = await fetch('/api/discount-codes/' + codice, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        credentials: 'include',
                        body: JSON.stringify({ attivo: nuovoAttivo })
                    });
                    const res = await r.json();
                    if (res.success) loadDiscountCodes();
                    else alert('Errore: ' + res.error);
                } catch(e) {
                    alert('Errore di rete: ' + e.message);
                }
            }

            // ─── Chiudi modal ─────────────────────────────────────────────
            function chiudiDiscountModal() {
                document.getElementById('discountModal').classList.add('hidden');
            }

            // Chiudi modal cliccando fuori
            document.getElementById('discountModal').addEventListener('click', function(e) {
                if (e.target === this) chiudiDiscountModal();
            });

            // Carica all'avvio
            document.addEventListener('DOMContentLoaded', loadDiscountCodes);
            if (document.readyState !== 'loading') loadDiscountCodes();
        </script>

        <!-- Script Settings: Definito QUI per essere disponibile agli handler inline -->
        <script>
            // ⚙️ FUNZIONE UPDATE SETTING - Definita prima degli handler
            window.updateSetting = async function(key, value) {
                try {
                    console.log('🔄 [SETTINGS] Aggiornamento setting:', key, '=', value);
                    
                    const response = await fetch('/api/settings/' + key, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ value: value })
                    });
                    
                    const result = await response.json();
                    
                    console.log('🔄 [SETTINGS] Response:', result);
                    
                    if (result.success) {
                        alert("✅ Impostazione aggiornata con successo!\\n\\n" + key + ' = ' + value);
                        console.log('✅ [SETTINGS] Setting aggiornato:', key, '=', value);
                    } else {
                        alert('❌ Errore: ' + result.error);
                        console.error('❌ [SETTINGS] Errore:', result.error);
                    }
                } catch (error) {
                    console.error('❌ [SETTINGS] Errore aggiornamento setting:', error);
                    alert('❌ Errore di comunicazione: ' + error.message);
                }
            };
            
            console.log('✅ [SETTINGS] Funzione window.updateSetting definita');
            
            // ⚙️ FUNZIONE LOAD SETTINGS - Carica i valori dal DB
            window.loadSettings = async function() {
                try {
                    console.log('📥 [SETTINGS] Caricamento settings dal database...');
                    const response = await fetch('/api/settings');
                    const data = await response.json();
                    
                    console.log('📥 [SETTINGS] Response:', data);
                    
                    if (data.success && data.settings) {
                        const settings = data.settings;
                        
                        // Update select states - tutti e 4 i settings
                        if (settings.hubspot_auto_import_enabled) {
                            const value = settings.hubspot_auto_import_enabled.value;
                            console.log('✅ [SETTINGS] HubSpot:', value);
                            const el = document.getElementById('selectHubspotAuto');
                            if (el) el.value = value;
                        }
                        if (settings.lead_email_notifications_enabled) {
                            const value = settings.lead_email_notifications_enabled.value;
                            console.log('✅ [SETTINGS] Lead Emails:', value);
                            const el = document.getElementById('selectLeadEmails');
                            if (el) el.value = value;
                        }
                        if (settings.admin_email_notifications_enabled) {
                            const value = settings.admin_email_notifications_enabled.value;
                            console.log('✅ [SETTINGS] Admin Emails:', value);
                            const el = document.getElementById('selectAdminEmails');
                            if (el) el.value = value;
                        }
                        if (settings.reminder_completion_enabled) {
                            const value = settings.reminder_completion_enabled.value;
                            console.log('✅ [SETTINGS] Reminder:', value);
                            const el = document.getElementById('selectReminderCompletion');
                            if (el) el.value = value;
                        }
                        
                        console.log('✅ [SETTINGS] Tutti e 4 gli switch caricati correttamente');
                    } else {
                        console.error('❌ [SETTINGS] Risposta API non valida:', data);
                    }
                } catch (error) {
                    console.error('❌ [SETTINGS] Errore caricamento settings:', error);
                }
            };
            
            console.log('✅ [SETTINGS] Funzione window.loadSettings definita');
            
            // Carica settings al caricamento pagina
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', window.loadSettings);
            } else {
                window.loadSettings();
            }
        </script>

        <!-- Elenco Assistiti -->
        <div class="bg-white p-6 rounded-xl shadow-sm mb-8">
            <div class="flex items-center justify-between mb-4">
                <h3 class="text-lg font-bold text-gray-800 flex items-center">
                    <i class="fas fa-users text-green-500 mr-2"></i>
                    Assistiti Attivi
                    <span id="assistitiCount" class="ml-3 text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full font-bold">0</span>
                </h3>
                <div class="flex space-x-2">
                    <input 
                        type="text" 
                        id="searchAssistitoCognome" 
                        class="border border-gray-300 rounded-lg px-3 py-2 text-sm w-56" 
                        placeholder="🔍 Cerca assistito..."
                        onkeyup="filterAssistiti()"
                    />
                    <button onclick="window.sidlyTelemetria()" style="display:flex;align-items:center;padding:8px 16px;border:0;border-radius:8px;background:#0d9488;color:#fff;cursor:pointer" title="Misure SiDLY degli assistiti: storico letto da SiDLY, medie (uso statistico)">
                        <i class="fas fa-heartbeat mr-2"></i>
                        Telemetria SiDLY
                    </button>
                    <button onclick="nuovoAssistito()" class="flex items-center px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
                        <i class="fas fa-user-plus mr-2"></i>
                        Nuovo Assistito
                    </button>
                </div>
            </div>
            <div class="overflow-x-auto">
                <table class="w-full">
                    <thead>
                        <tr class="border-b-2 border-gray-200 text-left">
                            <th class="pb-3 text-sm font-semibold text-gray-600">Assistito</th>
                            <th class="pb-3 text-sm font-semibold text-gray-600">IMEI Dispositivo</th>
                            <th class="pb-3 text-sm font-semibold text-gray-600">Email</th>
                            <th class="pb-3 text-sm font-semibold text-gray-600">Telefono</th>
                            <th class="pb-3 text-sm font-semibold text-gray-600">Servizio</th>
                            <th class="pb-3 text-sm font-semibold text-gray-600">Piano</th>
                            <th class="pb-3 text-sm font-semibold text-gray-600">Prezzo</th>
                            <th class="pb-3 text-sm font-semibold text-gray-600">IVA</th>
                            <th class="pb-3 text-sm font-semibold text-gray-600">Status</th>
                            <th class="pb-3 text-sm font-semibold text-gray-600">Azioni</th>
                        </tr>
                    </thead>
                    <tbody id="assistitiTable">
                        <tr>
                            <td colspan="10" class="py-8 text-center text-gray-400">
                                <i class="fas fa-spinner fa-spin text-3xl mb-2"></i>
                                <p>Caricamento assistiti...</p>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- Analisi Lead: Servizi, Piani e Fonti (Compattati su 1 riga) -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 mb-8">
            <!-- Distribuzione Servizi -->
            <div class="bg-white p-5 sm:p-6 lg:p-7 rounded-xl shadow-sm">
                <h3 class="text-lg font-bold text-gray-800 mb-4 flex items-center">
                    <i class="fas fa-chart-pie text-purple-500 mr-2"></i>
                    Distribuzione Servizi
                </h3>
                <div id="servicesChart" class="space-y-3">
                    <!-- Populated by JS -->
                </div>
            </div>

            <!-- Piano BASE vs AVANZATO -->
            <div class="bg-white p-5 sm:p-6 lg:p-7 rounded-xl shadow-sm">
                <h3 class="text-lg font-bold text-gray-800 mb-4 flex items-center">
                    <i class="fas fa-chart-bar text-blue-500 mr-2"></i>
                    Piano BASE vs AVANZATO
                </h3>
                <div id="plansChart" class="space-y-3">
                    <!-- Populated by JS -->
                </div>
            </div>


            <!-- Distribuzione per Fonte -->
            <div class="bg-white p-5 sm:p-6 lg:p-7 rounded-xl shadow-sm">
                <h3 class="text-lg font-bold text-gray-800 mb-4 flex items-center">
                    <i class="fas fa-source text-teal-500 mr-2"></i>
                    Distribuzione per Fonte
                </h3>
                <div id="fontesDistribution" class="space-y-3">
                    <!-- Distribuzione fonti verrà popolata dinamicamente -->
                </div>
            </div>
        </div>

        <!-- Ultimi Lead Ricevuti -->
        <div class="bg-white rounded-xl shadow-sm p-5 sm:p-6 lg:p-8">
            <div class="flex items-center justify-between mb-6">
                <h3 class="text-lg font-bold text-gray-800 flex items-center">
                    <i class="fas fa-clock text-green-500 mr-2"></i>
                    Ultimi Lead Ricevuti
                </h3>
                <span class="text-sm text-gray-500" id="lastUpdate">Aggiornato ora</span>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full table-auto">
                    <thead>
                        <tr class="border-b-2 border-gray-200 text-left">
                            <th class="pb-3 px-2 text-sm font-semibold text-gray-600 whitespace-nowrap">Lead ID</th>
                            <th class="pb-3 px-2 text-sm font-semibold text-gray-600 min-w-[180px]">Cliente</th>
                            <th class="pb-3 px-2 text-sm font-semibold text-gray-600 whitespace-nowrap">Telefono</th>
                            <th class="pb-3 px-2 text-sm font-semibold text-gray-600 whitespace-nowrap">Servizio</th>
                            <th class="pb-3 px-2 text-sm font-semibold text-gray-600 whitespace-nowrap">Piano</th>
                            <th class="pb-3 px-2 text-sm font-semibold text-gray-600 whitespace-nowrap">Dispositivo</th>
                            <th class="pb-3 px-2 text-sm font-semibold text-gray-600 whitespace-nowrap">Prezzo</th>
                            <th class="pb-3 px-2 text-sm font-semibold text-gray-600 whitespace-nowrap">Contratto</th>
                            <th class="pb-3 px-2 text-sm font-semibold text-gray-600 whitespace-nowrap">Data</th>
                        </tr>
                    </thead>
                    <tbody id="leadsTable">
                        <tr>
                            <td colspan="9" class="py-8 text-center text-gray-400">
                                <i class="fas fa-spinner fa-spin text-3xl mb-2"></i>
                                <p>Caricamento dati...</p>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>

    <!-- ============================================================ -->
    <!-- TABELLA DDT (inline nel dashboard operativo)                -->
    <!-- ============================================================ -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div class="bg-white p-6 rounded-xl shadow-sm">
            <div class="flex items-center justify-between mb-4 flex-wrap gap-2">
                <h3 class="text-lg font-bold text-gray-800 flex items-center">
                    <i class="fas fa-truck text-teal-500 mr-2"></i>
                    DDT – Documenti di Trasporto
                    <span id="ddtCount" class="ml-3 text-sm bg-teal-100 text-teal-700 px-3 py-1 rounded-full font-bold" title="DDT attive (esclusi INATTIVO/SOSTITUITO)">0</span>
                    <span id="ddtArchivedCount" class="ml-2 text-xs text-gray-500 font-normal hidden" title="DDT INATTIVO / SOSTITUITO: nascoste di default"></span>
                </h3>
                <div class="flex gap-2 flex-wrap">
                    <input type="text" id="searchDDT" class="border border-gray-300 rounded-lg px-3 py-2 text-sm w-48" placeholder="🔍 Cerca DDT..." oninput="filterDDTTable()">
                    <select id="filterDDTStatus" class="border border-gray-300 rounded-lg px-3 py-2 text-sm" onchange="filterDDTTable()">
                        <option value="">Tutti gli stati</option>
                        <option value="consegnato">Consegnato</option>
                        <option value="spedito">Spedito</option>
                        <option value="preparazione">In preparazione</option>
                        <option value="inattivo">Inattivo (archiviata)</option>
                        <option value="sostituito">Sostituito (archiviata)</option>
                    </select>
                    <label class="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 bg-gray-50 border border-gray-200 rounded-lg cursor-pointer select-none">
                        <input type="checkbox" id="showArchivedDDT" onchange="filterDDTTable()">
                        Mostra anche archiviate
                    </label>
                    <button onclick="openDDTCreate()" class="flex items-center px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors text-sm">
                        <i class="fas fa-plus mr-2"></i>Nuovo DDT
                    </button>
                    <a href="/admin/ddt" class="flex items-center px-3 py-2 text-sm bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors">
                        <i class="fas fa-external-link-alt mr-1"></i>Vista completa
                    </a>
                </div>
            </div>
            <div class="overflow-x-auto">
                <table class="w-full text-sm">
                    <thead>
                        <tr class="border-b-2 border-gray-200 text-left">
                            <th class="pb-3 px-2 text-xs font-semibold text-gray-500 uppercase whitespace-nowrap">N° DDT</th>
                            <th class="pb-3 px-2 text-xs font-semibold text-gray-500 uppercase whitespace-nowrap">Data</th>
                            <th class="pb-3 px-2 text-xs font-semibold text-gray-500 uppercase">Destinatario</th>
                            <th class="pb-3 px-2 text-xs font-semibold text-gray-500 uppercase">Dispositivo</th>
                            <th class="pb-3 px-2 text-xs font-semibold text-gray-500 uppercase whitespace-nowrap">IMEI / S/N</th>
                            <th class="pb-3 px-2 text-xs font-semibold text-gray-500 uppercase whitespace-nowrap">Contratto</th>
                            <th class="pb-3 px-2 text-xs font-semibold text-gray-500 uppercase whitespace-nowrap">PDF</th>
                            <th class="pb-3 px-2 text-xs font-semibold text-gray-500 uppercase">Stato</th>
                            <th class="pb-3 px-2 text-xs font-semibold text-gray-500 uppercase">Azioni</th>
                        </tr>
                    </thead>
                    <tbody id="ddtTable">
                        <tr><td colspan="9" class="py-8 text-center text-gray-400">
                            <i class="fas fa-spinner fa-spin text-3xl mb-2"></i><p>Caricamento DDT...</p>
                        </td></tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>

    <!-- ============================================================ -->
    <!-- TABELLA DISPOSITIVI (inline nel dashboard operativo)         -->
    <!-- ============================================================ -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div class="bg-white p-6 rounded-xl shadow-sm">
            <div class="flex items-center justify-between mb-4 flex-wrap gap-2">
                <h3 class="text-lg font-bold text-gray-800 flex items-center">
                    <i class="fas fa-mobile-alt text-cyan-500 mr-2"></i>
                    Magazzino Dispositivi SiDLY
                    <span id="devCount" class="ml-3 text-sm bg-cyan-100 text-cyan-700 px-3 py-1 rounded-full font-bold" title="Dispositivi non restituiti">0</span>
                    <span id="devReturnedCount" class="ml-2 text-xs text-gray-500 font-normal hidden" title="Dispositivi restituiti o inattivi: nascosti di default"></span>
                </h3>
                <div class="flex gap-2 flex-wrap">
                    <input type="text" id="searchDev" class="border border-gray-300 rounded-lg px-3 py-2 text-sm w-48" placeholder="🔍 Cerca IMEI / nome..." oninput="filterDevTable()">
                    <select id="filterDevStatus" class="border border-gray-300 rounded-lg px-3 py-2 text-sm" onchange="filterDevTable()">
                        <option value="">Tutti gli stati</option>
                        <option value="inventory">Magazzino</option>
                        <option value="assigned">Assegnato</option>
                        <option value="active">Attivo</option>
                        <option value="returned">Reso</option>
                        <option value="inattivo">Inattivo</option>
                    </select>
                    <label class="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 bg-gray-50 border border-gray-200 rounded-lg cursor-pointer select-none">
                        <input type="checkbox" id="showReturnedDev" onchange="filterDevTable()">
                        Mostra anche non attivi
                    </label>
                    <select id="filterDevModello" class="border border-gray-300 rounded-lg px-3 py-2 text-sm" onchange="filterDevTable()">
                        <option value="">Tutti i modelli</option>
                        <option value="SiDLY CARE PRO">SiDLY CARE PRO</option>
                        <option value="SiDLY VITAL CARE">SiDLY VITAL CARE</option>
                    </select>
                    <a href="/admin/devices" class="flex items-center px-3 py-2 text-sm bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors">
                        <i class="fas fa-external-link-alt mr-1"></i>Gestione completa
                    </a>
                </div>
            </div>
            <div class="overflow-x-auto">
                <table class="w-full text-sm">
                    <thead>
                        <tr class="border-b-2 border-gray-200 text-left">
                            <th class="pb-3 px-2 text-xs font-semibold text-gray-500 uppercase whitespace-nowrap">IMEI / S/N</th>
                            <th class="pb-3 px-2 text-xs font-semibold text-gray-500 uppercase">Modello</th>
                            <th class="pb-3 px-2 text-xs font-semibold text-gray-500 uppercase">Stato</th>
                            <th class="pb-3 px-2 text-xs font-semibold text-gray-500 uppercase">Assegnato a</th>
                            <th class="pb-3 px-2 text-xs font-semibold text-gray-500 uppercase whitespace-nowrap">Data ass.</th>
                            <th class="pb-3 px-2 text-xs font-semibold text-gray-500 uppercase text-center">Azioni</th>
                        </tr>
                    </thead>
                    <tbody id="devTable">
                        <tr><td colspan="5" class="py-8 text-center text-gray-400">
                            <i class="fas fa-spinner fa-spin text-3xl mb-2"></i><p>Caricamento dispositivi...</p>
                        </td></tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>

    <!-- DEVICE CRUD MODAL -->
    <div id="devModal" class="fixed inset-0 bg-black bg-opacity-50 z-50 hidden flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-screen overflow-y-auto">
            <div class="flex items-center justify-between p-6 border-b">
                <h3 class="text-lg font-bold text-gray-800" id="devModalTitle">Dispositivo</h3>
                <button onclick="closeDevModal()" class="text-gray-400 hover:text-gray-600 text-xl"><i class="fas fa-times"></i></button>
            </div>
            <div class="p-6" id="devModalBody"></div>
            <div class="px-6 pb-6 flex justify-end gap-2" id="devModalFooter">
                <button onclick="closeDevModal()" class="px-4 py-2 border rounded-lg text-gray-600 hover:bg-gray-50">Chiudi</button>
            </div>
        </div>
    </div>

    <!-- DDT CRUD MODAL -->
    <div id="ddtModal" class="fixed inset-0 bg-black bg-opacity-50 z-50 hidden flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-screen overflow-y-auto">
            <div class="flex items-center justify-between p-6 border-b">
                <h3 class="text-lg font-bold text-gray-800" id="ddtModalTitle">Dettaglio DDT</h3>
                <button onclick="closeDDTModal()" class="text-gray-400 hover:text-gray-600 text-xl"><i class="fas fa-times"></i></button>
            </div>
            <div class="p-6" id="ddtModalBody"></div>
            <div class="px-6 pb-6 flex justify-end gap-2" id="ddtModalFooter">
                <button onclick="closeDDTModal()" class="px-4 py-2 border rounded-lg text-gray-600 hover:bg-gray-50">Chiudi</button>
            </div>
        </div>
    </div>

    <script>
        // Helper function to escape HTML special characters
        function escapeHtml(text) {
            if (!text) return '';
            const map = {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#039;'
            };
            return String(text).replace(/[&<>"']/g, m => map[m]);
        }

        let refreshInterval;
        let isLoading = false;

        // ─── Fetch interceptor globale: invia sempre session cookie alle API ──
        (function patchFetchCredentials() {
            const _origFetch = window.fetch.bind(window);
            window.fetch = function(input, init) {
                const url = (typeof input === 'string') ? input
                          : (input instanceof Request) ? input.url
                          : String(input);
                if (url.startsWith('/api/') || url.startsWith(location.origin + '/api/')) {
                    init = Object.assign({}, init);
                    if (!init.credentials) init.credentials = 'include';
                }
                return _origFetch(input, init);
            };
        })();

        // ── DDT TABLE ────────────────────────────────────────────────
        let allDDTs = [];
        let allDevices = [];

        async function loadDDTTable() {
            try {
                const res = await fetch('/api/ddts');
                const data = await res.json();
                allDDTs = data.ddts || [];
                updateDDTCounters();
                filterDDTTable();
            } catch(e) {
                console.error('DDT load error:', e);
                const tb = document.getElementById('ddtTable');
                if (tb) tb.innerHTML = '<tr><td colspan="9" class="py-4 text-center text-red-400">Errore caricamento DDT</td></tr>';
            }
        }

        // Aggiorna tutti i DDT senza status corretto a CONSEGNATO + genera pdf_url
        async function fixDDTStatus() {
            if (!confirm('Aggiornare tutti i DDT senza pdf_url o con status vuoto/preparazione a CONSEGNATO?')) return;
            try {
                const response = await fetch('/api/ddts/fix-status', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include'
                });
                const result = await response.json();
                if (result.success) {
                    alert('COMPLETATO: ' + result.message + (result.updated === 0 ? ' (tutti i DDT avevano gia status corretto)' : ''));
                    loadDDTTable();
                } else {
                    alert('ERRORE: ' + (result.error || 'Errore sconosciuto'));
                }
            } catch (error) {
                alert('ERRORE di comunicazione: ' + error.message);
            }
        }

        // DDT archiviate (nascoste di default, mai cancellate): confronto case-insensitive
        function isDDTArchived(d) {
            const s = String(d.status || '').trim().toUpperCase();
            return s === 'INATTIVO' || s === 'SOSTITUITO';
        }

        function updateDDTCounters() {
            const archived = allDDTs.filter(isDDTArchived).length;
            document.getElementById('ddtCount').textContent = allDDTs.length - archived;
            const el = document.getElementById('ddtArchivedCount');
            if (el) {
                el.textContent = archived > 0 ? '(+' + archived + ' archiviate)' : '';
                el.classList.toggle('hidden', archived === 0);
            }
        }

        function filterDDTTable() {
            const q = (document.getElementById('searchDDT')?.value || '').toLowerCase();
            const st = (document.getElementById('filterDDTStatus')?.value || '').trim().toLowerCase();
            const showArchived = !!document.getElementById('showArchivedDDT')?.checked;
            let filtered = allDDTs.filter(d => {
                const matchQ = !q || (d.numero_ddt||'').toLowerCase().includes(q) || (d.destinatario_nome||'').toLowerCase().includes(q) || (d.serial_number||'').toLowerCase().includes(q);
                const matchSt = !st || String(d.status||'').trim().toLowerCase() === st;
                // Archiviate visibili solo con il toggle o se lo stato archiviato e' scelto esplicitamente
                const matchArch = !isDDTArchived(d) || showArchived || st === 'inattivo' || st === 'sostituito';
                return matchQ && matchSt && matchArch;
            });
            renderDDTTable(filtered);
        }

        function renderDDTTable(list) {
            const tb = document.getElementById('ddtTable');
            if (!tb) return;
            if (!list.length) {
                tb.innerHTML = '<tr><td colspan="9" class="py-6 text-center text-gray-400">Nessun DDT trovato</td></tr>';
                return;
            }
            const statusMap = {
                consegnato: ['bg-green-100 text-green-700','fa-check-circle','Consegnato'],
                spedito:    ['bg-yellow-100 text-yellow-700','fa-shipping-fast','Spedito'],
                preparazione:['bg-blue-100 text-blue-700','fa-box-open','Preparazione'],
                annullato:  ['bg-red-100 text-red-700','fa-times-circle','Annullato'],
                inattivo:   ['bg-gray-200 text-gray-600','fa-archive','Inattivo'],
                sostituito: ['bg-gray-200 text-gray-600','fa-exchange-alt','Sostituito']
            };
            tb.innerHTML = list.map((d) => {
                // idx = posizione in allDDTs (le azioni riga indicizzano allDDTs, non la lista filtrata)
                const idx = allDDTs.indexOf(d);
                const s = statusMap[String(d.status||'').trim().toLowerCase()] || ['bg-gray-100 text-gray-600','fa-question','—'];
                const dtStr = d.created_at ? new Date(d.created_at).toLocaleDateString('it-IT') : '—';
                // Usa sempre /api/ddts/:id/pdf-print — il pdf_url nel DB può essere obsoleto
                // (le DDT vecchie avevano pdf_url=/ddt/DDT_xxx.pdf che non esiste)
                const pdfHref = '/api/ddts/' + encodeURIComponent(d.id || d.numero_ddt) + '/pdf-print';
                const pdfBtn = '<a href="' + pdfHref + '" target="_blank" class="text-red-500 hover:text-red-700" title="Apri PDF DDT"><i class="fas fa-file-pdf"></i></a>';
                const contractLink = d.note
                    ? '<span class="text-xs text-gray-500 max-w-xs truncate block" title="' + escapeHtml(d.note) + '">' + escapeHtml(d.note).substring(0,30) + (d.note.length>30?'…':'') + '</span>'
                    : '—';
                const snDisplay = d.serial_number ? '<span class="font-mono text-xs">' + escapeHtml(d.serial_number) + '</span>' : '<span class="text-gray-300">—</span>';
                return '<tr class="border-b border-gray-100 hover:bg-gray-50">' +
                    '<td class="px-2 py-3 font-mono text-xs font-semibold text-teal-700 whitespace-nowrap">' + escapeHtml(d.numero_ddt||'—') + '</td>' +
                    '<td class="px-2 py-3 text-xs text-gray-500 whitespace-nowrap">' + dtStr + '</td>' +
                    '<td class="px-2 py-3 text-sm font-medium text-gray-900 whitespace-nowrap">' + escapeHtml(d.destinatario_nome||'—') + '</td>' +
                    '<td class="px-2 py-3 text-xs text-gray-600">' + escapeHtml(d.dispositivo||'—') + '</td>' +
                    '<td class="px-2 py-3">' + snDisplay + '</td>' +
                    '<td class="px-2 py-3">' + contractLink + '</td>' +
                    '<td class="px-2 py-3 text-center">' + pdfBtn + '</td>' +
                    '<td class="px-2 py-3"><span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ' + s[0] + '"><i class="fas ' + s[1] + '"></i>' + s[2] + '</span></td>' +
                    '<td class="px-2 py-3 whitespace-nowrap">' +
                        '<button onclick="openDDTDetail(' + idx + ')" class="text-blue-500 hover:text-blue-700 mr-2" title="Dettaglio"><i class="fas fa-eye"></i></button>' +
                        '<button onclick="openDDTEdit(' + idx + ')" class="text-green-500 hover:text-green-700 mr-2" title="Modifica"><i class="fas fa-edit"></i></button>' +
                        '<button onclick="generaPrefatturaDash(' + idx + ')" class="text-purple-600 hover:text-purple-800 mr-2" title="Genera Pre-Fattura"><i class="fas fa-file-invoice"></i></button>' +
                        '<button onclick="deleteDDT(' + idx + ')" class="text-red-400 hover:text-red-600" title="Elimina"><i class="fas fa-trash"></i></button>' +
                    '</td></tr>';
            }).join('');
        }

        function generaPrefatturaDash(idx) {
            var dObj = typeof idx === 'number' ? allDDTs[idx] : allDDTs.find(function(x) { return x.id === idx || x.numero_ddt === idx; });
            var id = dObj ? (dObj.id || dObj.numero_ddt) : idx;
            var label = dObj ? (dObj.numero_ddt || id) : id;
            var note = prompt('Note aggiuntive (opzionale):') || '';
            if (!window.confirm('Generare la pre-fattura per il DDT ' + label + '?')) return;
            fetch('/api/ddts/' + encodeURIComponent(id) + '/prefattura', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ note: note }) })
            .then(function(r) { return r.json(); })
            .then(function(data) {
                if (data.success) {
                    var emailInfo = data.email_inviata ? ('Email inviata a: ' + data.email_commercialista) : (data.email_commercialista ? ('Email non inviata: ' + (data.email_error || 'errore')) : 'Nessun indirizzo email trovato.');
                    alert('Pre-fattura ' + data.numero_prefattura + ' creata. Imponibile: EUR ' + (data.imponibile || 0).toFixed(2) + ' | IVA ' + data.iva_pct + '%: EUR ' + (data.iva_amt || 0).toFixed(2) + ' | Totale: EUR ' + (data.totale || 0).toFixed(2) + ' | ' + emailInfo);
                    window.open('/api/ddts/' + encodeURIComponent(id) + '/prefattura-html', '_blank');
                } else {
                    alert('Errore: ' + (data.error || 'Errore sconosciuto'));
                }
            })
            .catch(function(e) { alert('Errore di rete: ' + e.message); });
        }

        function openDDTDetail(idx) {
            const d = typeof idx === 'number' ? allDDTs[idx] : allDDTs.find(x => x.id === idx || x.numero_ddt === idx);
            if (!d) return;
            document.getElementById('ddtModalTitle').textContent = 'DDT ' + (d.numero_ddt||d.id);
            // Usa sempre /api/ddts/:id/pdf-print (il pdf_url nel DB può essere obsoleto)
            const pdfDetailHref = '/api/ddts/' + encodeURIComponent(d.id || d.numero_ddt) + '/pdf-print';
            const pdfLink = '<a href="' + pdfDetailHref + '" target="_blank" class="text-red-600 hover:underline"><i class="fas fa-file-pdf mr-1"></i>Apri PDF</a>';
            document.getElementById('ddtModalBody').innerHTML =
                '<div class="grid grid-cols-2 gap-3 text-sm">' +
                '<div><span class="font-semibold text-gray-500">N° DDT:</span><p class="font-mono">' + escapeHtml(d.numero_ddt) + '</p></div>' +
                '<div><span class="font-semibold text-gray-500">Data:</span><p>' + (d.created_at ? new Date(d.created_at).toLocaleDateString('it-IT') : '—') + '</p></div>' +
                '<div><span class="font-semibold text-gray-500">Destinatario:</span><p>' + escapeHtml(d.destinatario_nome||'—') + '</p></div>' +
                '<div><span class="font-semibold text-gray-500">Città:</span><p>' + escapeHtml((d.destinatario_citta||'') + (d.destinatario_provincia ? ' (' + d.destinatario_provincia + ')' : '')) + '</p></div>' +
                '<div><span class="font-semibold text-gray-500">Indirizzo:</span><p>' + escapeHtml(d.destinatario_indirizzo||'—') + '</p></div>' +
                '<div><span class="font-semibold text-gray-500">CAP:</span><p>' + escapeHtml(d.destinatario_cap||'—') + '</p></div>' +
                '<div><span class="font-semibold text-gray-500">Dispositivo:</span><p>' + escapeHtml(d.dispositivo||'—') + '</p></div>' +
                '<div><span class="font-semibold text-gray-500">IMEI / S/N:</span><p class="font-mono">' + escapeHtml(d.serial_number||'—') + '</p></div>' +
                '<div><span class="font-semibold text-gray-500">Stato:</span><p>' + escapeHtml(d.status||'—') + '</p></div>' +
                '<div><span class="font-semibold text-gray-500">PDF:</span><p>' + pdfLink + '</p></div>' +
                (d.note ? '<div class="col-span-2"><span class="font-semibold text-gray-500">Note / Contratto:</span><p class="text-gray-600 text-xs">' + escapeHtml(d.note) + '</p></div>' : '') +
                '</div>';
            const dIdx = allDDTs.indexOf(d);
            document.getElementById('ddtModalFooter').innerHTML =
                '<button onclick="closeDDTModal()" class="px-4 py-2 border rounded-lg text-gray-600 hover:bg-gray-50">Chiudi</button>' +
                '<button onclick="openDDTEdit(' + dIdx + ')" class="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 ml-2">Modifica</button>';
            document.getElementById('ddtModal').classList.remove('hidden');
        }

        function openDDTEdit(idx) {
            const d = typeof idx === 'number' ? allDDTs[idx] : allDDTs.find(x => x.id === idx || x.numero_ddt === idx);
            if (!d) return;
            document.getElementById('ddtModalTitle').textContent = 'Modifica DDT ' + (d.numero_ddt||d.id);
            document.getElementById('ddtModalBody').innerHTML =
                '<form id="ddtEditForm" class="grid grid-cols-2 gap-3 text-sm">' +
                '<div class="col-span-2 sm:col-span-1"><label class="font-semibold text-gray-600">Destinatario</label>' +
                '<input name="destinatario_nome" value="' + escapeHtml(d.destinatario_nome||'') + '" class="mt-1 w-full border rounded-lg px-3 py-2 text-sm"></div>' +
                '<div><label class="font-semibold text-gray-600">Indirizzo</label>' +
                '<input name="destinatario_indirizzo" value="' + escapeHtml(d.destinatario_indirizzo||'') + '" class="mt-1 w-full border rounded-lg px-3 py-2 text-sm"></div>' +
                '<div><label class="font-semibold text-gray-600">CAP</label>' +
                '<input name="destinatario_cap" value="' + escapeHtml(d.destinatario_cap||'') + '" class="mt-1 w-full border rounded-lg px-3 py-2 text-sm"></div>' +
                '<div><label class="font-semibold text-gray-600">Città</label>' +
                '<input name="destinatario_citta" value="' + escapeHtml(d.destinatario_citta||'') + '" class="mt-1 w-full border rounded-lg px-3 py-2 text-sm"></div>' +
                '<div><label class="font-semibold text-gray-600">Provincia</label>' +
                '<input name="destinatario_provincia" value="' + escapeHtml(d.destinatario_provincia||'') + '" class="mt-1 w-full border rounded-lg px-3 py-2 text-sm" maxlength="2"></div>' +
                '<div><label class="font-semibold text-gray-600">Dispositivo</label>' +
                '<select name="dispositivo" class="mt-1 w-full border rounded-lg px-3 py-2 text-sm">' +
                '<option value="SiDLY CARE PRO"' + (d.dispositivo==='SiDLY CARE PRO'?' selected':'') + '>SiDLY CARE PRO</option>' +
                '<option value="SiDLY VITAL CARE"' + (d.dispositivo==='SiDLY VITAL CARE'?' selected':'') + '>SiDLY VITAL CARE</option>' +
                '</select></div>' +
                '<div><label class="font-semibold text-gray-600">IMEI / S/N</label>' +
                '<input name="serial_number" value="' + escapeHtml(d.serial_number||'') + '" class="mt-1 w-full border rounded-lg px-3 py-2 text-sm font-mono"></div>' +
                '<div><label class="font-semibold text-gray-600">Stato</label>' +
                '<select name="status" class="mt-1 w-full border rounded-lg px-3 py-2 text-sm">' +
                '<option value="consegnato"' + (d.status==='consegnato'?' selected':'') + '>Consegnato</option>' +
                '<option value="spedito"' + (d.status==='spedito'?' selected':'') + '>Spedito</option>' +
                '<option value="preparazione"' + (d.status==='preparazione'?' selected':'') + '>In preparazione</option>' +
                '<option value="annullato"' + (d.status==='annullato'?' selected':'') + '>Annullato</option>' +
                '</select></div>' +
                '<div class="col-span-2"><label class="font-semibold text-gray-600">URL PDF</label>' +
                '<input name="pdf_url" value="' + escapeHtml(d.pdf_url||'') + '" class="mt-1 w-full border rounded-lg px-3 py-2 text-sm" placeholder="/contratti/file.pdf"></div>' +
                '<div class="col-span-2"><label class="font-semibold text-gray-600">Note / Rif. Contratto</label>' +
                '<textarea name="note" rows="2" class="mt-1 w-full border rounded-lg px-3 py-2 text-sm">' + escapeHtml(d.note||'') + '</textarea></div>' +
                '</form>';
            const editIdx = allDDTs.indexOf(d);
            document.getElementById('ddtModalFooter').innerHTML =
                '<button onclick="closeDDTModal()" class="px-4 py-2 border rounded-lg text-gray-600 hover:bg-gray-50">Annulla</button>' +
                '<button onclick="saveDDTEdit(' + editIdx + ')" class="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 ml-2"><i class="fas fa-save mr-1"></i>Salva</button>';
            document.getElementById('ddtModal').classList.remove('hidden');
        }

        async function saveDDTEdit(idx) {
            const dObj = typeof idx === 'number' ? allDDTs[idx] : allDDTs.find(x => x.id === idx || x.numero_ddt === idx);
            const id = dObj ? (dObj.id || dObj.numero_ddt) : idx;
            const form = document.getElementById('ddtEditForm');
            if (!form) return;
            const fd = new FormData(form);
            const payload = {};
            fd.forEach((v, k) => { payload[k] = v; });
            try {
                const res = await fetch('/api/ddts/' + id, { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify(payload) });
                const data = await res.json();
                if (data.success) {
                    closeDDTModal();
                    await loadDDTTable();
                    showToast('DDT aggiornato con successo', 'success');
                } else {
                    showToast('Errore: ' + (data.error||'Sconosciuto'), 'error');
                }
            } catch(e) { showToast('Errore di rete', 'error'); }
        }

        function openDDTCreate() {
            document.getElementById('ddtModalTitle').textContent = 'Nuovo DDT';
            document.getElementById('ddtModalBody').innerHTML =
                '<form id="ddtCreateForm" class="grid grid-cols-2 gap-3 text-sm">' +
                '<div class="col-span-2 sm:col-span-1"><label class="font-semibold text-gray-600">Destinatario *</label>' +
                '<input name="destinatario_nome" required class="mt-1 w-full border rounded-lg px-3 py-2 text-sm"></div>' +
                '<div><label class="font-semibold text-gray-600">Indirizzo</label>' +
                '<input name="destinatario_indirizzo" class="mt-1 w-full border rounded-lg px-3 py-2 text-sm"></div>' +
                '<div><label class="font-semibold text-gray-600">CAP</label>' +
                '<input name="destinatario_cap" class="mt-1 w-full border rounded-lg px-3 py-2 text-sm"></div>' +
                '<div><label class="font-semibold text-gray-600">Città</label>' +
                '<input name="destinatario_citta" class="mt-1 w-full border rounded-lg px-3 py-2 text-sm"></div>' +
                '<div><label class="font-semibold text-gray-600">Provincia</label>' +
                '<input name="destinatario_provincia" class="mt-1 w-full border rounded-lg px-3 py-2 text-sm" maxlength="2"></div>' +
                '<div><label class="font-semibold text-gray-600">Dispositivo *</label>' +
                '<select name="dispositivo" class="mt-1 w-full border rounded-lg px-3 py-2 text-sm">' +
                '<option value="SiDLY CARE PRO">SiDLY CARE PRO</option>' +
                '<option value="SiDLY VITAL CARE">SiDLY VITAL CARE</option>' +
                '</select></div>' +
                '<div><label class="font-semibold text-gray-600">IMEI / S/N</label>' +
                '<input name="serial_number" class="mt-1 w-full border rounded-lg px-3 py-2 text-sm font-mono" placeholder="868298..."></div>' +
                '<div><label class="font-semibold text-gray-600">Stato</label>' +
                '<select name="status" class="mt-1 w-full border rounded-lg px-3 py-2 text-sm">' +
                '<option value="preparazione">In preparazione</option>' +
                '<option value="spedito">Spedito</option>' +
                '<option value="consegnato">Consegnato</option>' +
                '</select></div>' +
                '<div class="col-span-2"><label class="font-semibold text-gray-600">URL PDF</label>' +
                '<input name="pdf_url" class="mt-1 w-full border rounded-lg px-3 py-2 text-sm" placeholder="/contratti/file.pdf"></div>' +
                '<div class="col-span-2"><label class="font-semibold text-gray-600">Note / Rif. Contratto</label>' +
                '<textarea name="note" rows="2" class="mt-1 w-full border rounded-lg px-3 py-2 text-sm"></textarea></div>' +
                '</form>';
            document.getElementById('ddtModalFooter').innerHTML =
                '<button onclick="closeDDTModal()" class="px-4 py-2 border rounded-lg text-gray-600 hover:bg-gray-50">Annulla</button>' +
                '<button onclick="createDDT()" class="px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 ml-2"><i class="fas fa-plus mr-1"></i>Crea DDT</button>';
            document.getElementById('ddtModal').classList.remove('hidden');
        }

        async function createDDT() {
            const form = document.getElementById('ddtCreateForm');
            if (!form) return;
            if (!form.checkValidity()) { form.reportValidity(); return; }
            const fd = new FormData(form);
            const payload = {};
            fd.forEach((v, k) => { payload[k] = v; });
            payload.quantita = 1;
            try {
                const res = await fetch('/api/ddts', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(payload) });
                const data = await res.json();
                if (data.success) {
                    closeDDTModal();
                    await loadDDTTable();
                    showToast('DDT creato con successo', 'success');
                } else {
                    showToast('Errore: ' + (data.error||'Sconosciuto'), 'error');
                }
            } catch(e) { showToast('Errore di rete', 'error'); }
        }

        async function deleteDDT(idx) {
            const dObj = typeof idx === 'number' ? allDDTs[idx] : allDDTs.find(x => x.id === idx || x.numero_ddt === idx);
            const id = dObj ? (dObj.id || dObj.numero_ddt) : idx;
            if (!confirm('Eliminare il DDT ' + (dObj ? (dObj.numero_ddt || id) : id) + '?')) return;
            try {
                const res = await fetch('/api/ddts/' + encodeURIComponent(id), { method: 'DELETE' });
                const data = await res.json();
                if (data.success) {
                    await loadDDTTable();
                    showToast('DDT eliminato', 'success');
                } else {
                    showToast('Errore: ' + (data.error||'Sconosciuto'), 'error');
                }
            } catch(e) { showToast('Errore di rete', 'error'); }
        }

        function closeDDTModal() {
            document.getElementById('ddtModal').classList.add('hidden');
        }

        // ── DEVICES TABLE ─────────────────────────────────────────────
        async function loadDevTable() {
            try {
                const res = await fetch('/api/devices/inventory');
                const data = await res.json();
                // La query inventario usa LEFT JOIN su ddts/assistiti: un dispositivo puo' comparire
                // piu' volte. Deduplica per device_id (fallback IMEI) conservando i dati piu' completi.
                const raw = (data.data?.devices || data.devices || []);
                const byKey = new Map();
                raw.forEach(d => {
                    const key = d.device_id != null ? 'id:' + d.device_id : 'imei:' + (d.imei || d.serial_number || '');
                    const prev = byKey.get(key);
                    if (!prev) { byKey.set(key, Object.assign({}, d)); return; }
                    ['assegnato_a','assegnato_assistito','assegnato_richiedente','ddt_date','ddt_numero'].forEach(k => {
                        if (!prev[k] && d[k]) prev[k] = d[k];
                    });
                });
                allDevices = Array.from(byKey.values());
                updateDevCounters();
                filterDevTable();
            } catch(e) {
                console.error('Devices load error:', e);
                const tb = document.getElementById('devTable');
                if (tb) tb.innerHTML = '<tr><td colspan="5" class="py-4 text-center text-red-400">Errore caricamento dispositivi</td></tr>';
            }
        }

        // Dispositivi restituiti (returned): fuori dal conteggio e dalla lista di default, mai cancellati
        function isDevReturned(d) {
            const st = String(d.status || '').trim().toLowerCase();
            return st === 'returned' || st === 'inattivo';
        }

        function updateDevCounters() {
            const returned = allDevices.filter(isDevReturned).length;
            document.getElementById('devCount').textContent = allDevices.length - returned;
            const el = document.getElementById('devReturnedCount');
            if (el) {
                el.textContent = returned > 0 ? '(+' + returned + ' non attivi)' : '';
                el.classList.toggle('hidden', returned === 0);
            }
        }

        function filterDevTable() {
            const q = (document.getElementById('searchDev')?.value || '').toLowerCase();
            const st = (document.getElementById('filterDevStatus')?.value || '').trim().toLowerCase();
            const md = (document.getElementById('filterDevModello')?.value || '').toLowerCase();
            const showReturned = !!document.getElementById('showReturnedDev')?.checked;
            let filtered = allDevices.filter(d => {
                const matchQ = !q || (d.imei||'').toLowerCase().includes(q) || (d.assegnato_a||'').toLowerCase().includes(q) || (d.model||d.modello||'').toLowerCase().includes(q);
                const matchSt = !st || String(d.status||'').trim().toLowerCase() === st;
                const matchMd = !md || (d.model||d.modello||'').toLowerCase().includes(md);
                const matchRet = !isDevReturned(d) || showReturned || st === 'returned' || st === 'inattivo';
                return matchQ && matchSt && matchMd && matchRet;
            });
            renderDevTable(filtered);
        }

        function renderDevTable(list) {
            const tb = document.getElementById('devTable');
            if (!tb) return;
            if (!list.length) {
                tb.innerHTML = '<tr><td colspan="6" class="py-6 text-center text-gray-400">Nessun dispositivo trovato</td></tr>';
                return;
            }
            const statusMap = {
                active:    ['bg-green-100 text-green-700','fa-check-circle','Attivo'],
                assigned:  ['bg-blue-100 text-blue-700','fa-user-check','Assegnato'],
                inventory: ['bg-gray-100 text-gray-600','fa-warehouse','Magazzino'],
                shipped:   ['bg-yellow-100 text-yellow-700','fa-shipping-fast','Spedito'],
                returned:  ['bg-red-100 text-red-700','fa-undo','Reso'],
                inattivo:  ['bg-gray-200 text-gray-600','fa-archive','Inattivo'],
                unassigned:['bg-orange-100 text-orange-700','fa-box-open','Non assegnato']
            };
            tb.innerHTML = list.map(d => {
                const modello = d.model || d.modello || '—';
                const imei = d.imei || d.serial_number || '—';
                const assigned = d.assegnato_a || d.assegnato_assistito || '';
                const effectiveStatus = isDevReturned(d) ? (String(d.status||'').trim().toLowerCase() === 'inattivo' ? 'inattivo' : 'returned') : (assigned ? 'assigned' : 'unassigned');
                const s = statusMap[effectiveStatus];
                const ddtDate = d.ddt_date || d.assigned_at;
                const dtStr = ddtDate ? new Date(ddtDate).toLocaleDateString('it-IT') : '—';
                const assignedDisplay = assigned || '<span class="text-orange-400 italic">Non assegnato</span>';
                return '<tr class="border-b border-gray-100 hover:bg-gray-50" data-imei="' + escapeHtml(imei) + '">' +
                    '<td class="px-2 py-3 font-mono text-xs font-medium text-gray-800">' + escapeHtml(imei) + '</td>' +
                    '<td class="px-2 py-3 text-sm text-gray-700">' + escapeHtml(modello) + '</td>' +
                    '<td class="px-2 py-3"><span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ' + s[0] + '"><i class="fas ' + s[1] + '"></i>' + s[2] + '</span></td>' +
                    '<td class="px-2 py-3 text-sm text-gray-700">' + assignedDisplay + '</td>' +
                    '<td class="px-2 py-3 text-xs text-gray-400">' + dtStr + '</td>' +
                    '<td class="px-2 py-3 text-center whitespace-nowrap">' +
                        '<button data-action="detail" class="text-blue-500 hover:text-blue-700 mr-2" title="Dettaglio"><i class="fas fa-eye"></i></button>' +
                        '<button data-action="edit"   class="text-green-500 hover:text-green-700 mr-2" title="Modifica"><i class="fas fa-edit"></i></button>' +
                        '<button data-action="delete" class="text-red-400 hover:text-red-600" title="Elimina"><i class="fas fa-trash"></i></button>' +
                    '</td>' +
                    '</tr>';
            }).join('');
        }

        function openDevModal() { document.getElementById('devModal').classList.remove('hidden'); }
        function closeDevModal() { document.getElementById('devModal').classList.add('hidden'); }

        // Event delegation per i pulsanti CRUD dispositivi
        document.getElementById('devTable').addEventListener('click', function(e) {
            const btn = e.target.closest('button[data-action]');
            if (!btn) return;
            const row = btn.closest('tr[data-imei]');
            if (!row) return;
            const imei = row.getAttribute('data-imei');
            const action = btn.getAttribute('data-action');
            if (action === 'detail') openDevDetail(imei);
            else if (action === 'edit') openDevEdit(imei);
            else if (action === 'delete') deleteDevice(imei);
        });

        function openDevDetail(imei) {
            const d = allDevices.find(x => (x.imei || x.serial_number) === imei);
            if (!d) return;
            const modello = d.model || d.modello || '—';
            const assigned = d.assegnato_a || '—';
            const ddtDate = d.ddt_date || d.assigned_at;
            const dtStr = ddtDate ? new Date(ddtDate).toLocaleDateString('it-IT') : '—';
            const ddt = d.ddt_numero || '—';
            document.getElementById('devModalTitle').textContent = 'Dispositivo ' + imei;
            document.getElementById('devModalBody').innerHTML =
                '<div class="grid grid-cols-2 gap-4 text-sm">' +
                '<div><span class="font-semibold text-gray-500">IMEI / S/N</span><p class="font-mono mt-1">' + escapeHtml(imei) + '</p></div>' +
                '<div><span class="font-semibold text-gray-500">Modello</span><p class="mt-1">' + escapeHtml(modello) + '</p></div>' +
                '<div><span class="font-semibold text-gray-500">Assegnato a</span><p class="mt-1">' + escapeHtml(assigned) + '</p></div>' +
                '<div><span class="font-semibold text-gray-500">Data assegnazione</span><p class="mt-1">' + dtStr + '</p></div>' +
                '<div><span class="font-semibold text-gray-500">N° DDT</span><p class="font-mono mt-1">' + escapeHtml(ddt) + '</p></div>' +
                '<div><span class="font-semibold text-gray-500">Stato DB</span><p class="mt-1 capitalize">' + escapeHtml(d.status || '—') + '</p></div>' +
                '</div>';
            const footerEditBtn = document.createElement('button');
            footerEditBtn.className = 'px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700';
            footerEditBtn.innerHTML = '<i class="fas fa-edit mr-1"></i>Modifica';
            footerEditBtn.onclick = function() { openDevEdit(imei); };
            const footerCloseBtn = document.createElement('button');
            footerCloseBtn.className = 'px-4 py-2 border rounded-lg text-gray-600 hover:bg-gray-50';
            footerCloseBtn.textContent = 'Chiudi';
            footerCloseBtn.onclick = closeDevModal;
            const footer = document.getElementById('devModalFooter');
            footer.innerHTML = '';
            footer.appendChild(footerCloseBtn);
            footer.appendChild(footerEditBtn);
            openDevModal();
        }

        function openDevEdit(imei) {
            const d = allDevices.find(x => (x.imei || x.serial_number) === imei);
            if (!d) return;
            const modello = d.model || d.modello || '';
            const status = d.status || 'assigned';
            document.getElementById('devModalTitle').textContent = 'Modifica dispositivo';
            document.getElementById('devModalBody').innerHTML =
                '<div class="space-y-4 text-sm">' +
                '<div>' +
                '  <label class="block font-semibold text-gray-600 mb-1">IMEI / S/N</label>' +
                '  <input id="editDevImei" type="text" value="' + escapeHtml(imei) + '" readonly class="w-full border border-gray-200 rounded-lg px-3 py-2 bg-gray-50 font-mono text-xs text-gray-500">' +
                '</div>' +
                '<div>' +
                '  <label class="block font-semibold text-gray-600 mb-1">Modello</label>' +
                '  <select id="editDevModello" class="w-full border border-gray-300 rounded-lg px-3 py-2">' +
                '    <option value="SiDLY CARE PRO"' + (modello === 'SiDLY CARE PRO' ? ' selected' : '') + '>SiDLY CARE PRO</option>' +
                '    <option value="SiDLY VITAL CARE"' + (modello === 'SiDLY VITAL CARE' ? ' selected' : '') + '>SiDLY VITAL CARE</option>' +
                '  </select>' +
                '</div>' +
                '<div>' +
                '  <label class="block font-semibold text-gray-600 mb-1">Stato</label>' +
                '  <select id="editDevStatus" class="w-full border border-gray-300 rounded-lg px-3 py-2">' +
                '    <option value="inventory"'  + (status === 'inventory'  ? ' selected' : '') + '>Magazzino</option>' +
                '    <option value="assigned"'   + (status === 'assigned'   ? ' selected' : '') + '>Assegnato</option>' +
                '    <option value="active"'     + (status === 'active'     ? ' selected' : '') + '>Attivo</option>' +
                '    <option value="shipped"'    + (status === 'shipped'    ? ' selected' : '') + '>Spedito</option>' +
                '    <option value="returned"'   + (status === 'returned'   ? ' selected' : '') + '>Reso</option>' +
                '  </select>' +
                '</div>' +
                '<p id="editDevError" class="text-red-600 text-xs hidden"></p>' +
                '</div>';
            const footer2 = document.getElementById('devModalFooter');
            footer2.innerHTML = '';
            const cancelBtn2 = document.createElement('button');
            cancelBtn2.className = 'px-4 py-2 border rounded-lg text-gray-600 hover:bg-gray-50';
            cancelBtn2.textContent = 'Annulla';
            cancelBtn2.onclick = closeDevModal;
            const saveBtn = document.createElement('button');
            saveBtn.className = 'px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700';
            saveBtn.innerHTML = '<i class="fas fa-save mr-1"></i>Salva';
            saveBtn.onclick = saveDevEdit;
            footer2.appendChild(cancelBtn2);
            footer2.appendChild(saveBtn);
            openDevModal();
        }

        async function saveDevEdit() {
            const imei = document.getElementById('editDevImei').value;
            const modello = document.getElementById('editDevModello').value;
            const status = document.getElementById('editDevStatus').value;
            const errEl = document.getElementById('editDevError');
            try {
                const res = await fetch('/api/devices/update/' + encodeURIComponent(imei), {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ modello, status })
                });
                const j = await res.json();
                if (!j.success) throw new Error(j.error || 'Errore sconosciuto');
                closeDevModal();
                showToast('Dispositivo aggiornato ✓', 'success');
                loadDevTable();
            } catch(e) {
                errEl.textContent = e.message;
                errEl.classList.remove('hidden');
            }
        }

        function deleteDevice(imei) {
            const d = allDevices.find(x => (x.imei || x.serial_number) === imei);
            if (!d) return;
            const nome = d.assegnato_a ? d.assegnato_a : 'nessun assistito';
            document.getElementById('devModalTitle').innerHTML = '<span class="text-red-600"><i class="fas fa-exclamation-triangle mr-2"></i>Elimina dispositivo</span>';
            document.getElementById('devModalBody').innerHTML =
                '<div class="text-sm space-y-3">' +
                '<p class="text-gray-700">Sei sicuro di voler eliminare il dispositivo:</p>' +
                '<div class="bg-red-50 border border-red-200 rounded-lg p-3">' +
                '<p class="font-mono font-semibold text-gray-800">' + escapeHtml(imei) + '</p>' +
                '<p class="text-gray-600">' + escapeHtml(d.model || d.modello || '') + ' — ' + escapeHtml(nome) + '</p>' +
                '</div>' +
                '<p class="text-red-600 font-semibold">⚠️ Questa operazione è irreversibile.</p>' +
                '</div>';
            const footer3 = document.getElementById('devModalFooter');
            footer3.innerHTML = '';
            const cancelBtn3 = document.createElement('button');
            cancelBtn3.className = 'px-4 py-2 border rounded-lg text-gray-600 hover:bg-gray-50';
            cancelBtn3.textContent = 'Annulla';
            cancelBtn3.onclick = closeDevModal;
            const delBtn = document.createElement('button');
            delBtn.className = 'px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700';
            delBtn.innerHTML = '<i class="fas fa-trash mr-1"></i>Elimina';
            delBtn.onclick = function() { confirmDeleteDevice(imei); };
            footer3.appendChild(cancelBtn3);
            footer3.appendChild(delBtn);
            openDevModal();
        }

        async function confirmDeleteDevice(imei) {
            try {
                const res = await fetch('/api/devices/' + encodeURIComponent(imei), { method: 'DELETE' });
                const j = await res.json();
                if (!j.success) throw new Error(j.error || 'Errore');
                closeDevModal();
                showToast('Dispositivo eliminato ✓', 'success');
                loadDevTable();
            } catch(e) {
                showToast('Errore: ' + e.message, 'error');
            }
        }

        function showToast(msg, type) {
            const existing = document.getElementById('toastMsg');
            if (existing) existing.remove();
            const toast = document.createElement('div');
            toast.id = 'toastMsg';
            toast.className = 'fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl shadow-lg text-white text-sm font-semibold ' +
                (type === 'success' ? 'bg-green-500' : 'bg-red-500');
            toast.textContent = msg;
            document.body.appendChild(toast);
            setTimeout(() => toast.remove(), 3000);
        }

        // Carica dati iniziali
        loadDashboardData();
        loadDDTTable();
        loadDevTable();

        // ✅ Esponi refreshDashboardData per auto-import script e altri trigger esterni
        window.refreshDashboardData = function() {
            loadDashboardData();
        };

        // Auto-refresh ogni 10 minuti (ridotto da 30s per preservare quota D1 free tier)
        refreshInterval = setInterval(() => {
            if (!isLoading) {
                loadDashboardData();
            }
        }, 600000);

        async function loadDashboardData() {
            // Previeni chiamate sovrapposte
            if (isLoading) return;
            
            isLoading = true;
            try {
                // Carica lead — limit alto per includere tutti i leads senza timeout D1
                const cacheBuster = Date.now();
                const allLeadsResponse = await fetch(\`/api/leads?limit=9999&_=\${cacheBuster}\`);
                const allLeadsData = await allLeadsResponse.json();
                const allLeads = allLeadsData.leads || [];
                
                // Carica CONTRATTI reali per conteggio accurato
                const contractsResponse = await fetch('/api/contratti?limit=100');
                const contractsData = await contractsResponse.json();
                const contracts = contractsData.contracts || contractsData.contratti || contractsData.data || [];
                
                // Carica ASSISTITI reali con IMEI
                const assistitiResponse = await fetch('/api/assistiti', { credentials: 'include' });
                const assistitiData = await assistitiResponse.json();
                const assistiti = assistitiData.assistiti || [];
                
                // ✅ FIX BUG 4: usa il conteggio totale reale dal server, non allLeads.length
                const totalLeads = allLeadsData.total || allLeads.length;
                const contratti = contracts.length; // Conta contratti reali, non lead convertiti
                const topService = 'eCura PRO';
                
                // Aggiorna KPI
                document.getElementById('totalLeads').textContent = totalLeads;
                document.getElementById('contractsSent').textContent = contratti;
                document.getElementById('emailsSent').textContent = '0'; // TODO
                document.getElementById('topService').textContent = topService;

                // Filtra ultimi 3 mesi (90 giorni) e NON convertiti
                const threeMonthsAgo = new Date();
                threeMonthsAgo.setDate(threeMonthsAgo.getDate() - 90);
                
                // REGOLA: Mostra solo lead NON convertiti (senza hardcoding)
                // Un lead è DAVVERO convertito SOLO se ha:
                // 1. Status: CONVERTED, CONTRACT_SIGNED, ACTIVE
                // 2. Note con parole chiave FORTE: "firmato", "pagato", "consegnato", "attivo"
                // 
                // IMPORTANTE: "inviato contratto" NON significa convertito!
                // Solo quando c'è conferma di firma/pagamento/consegna
                
                const recentLeads = allLeads.filter(lead => {
                    const leadDate = new Date(lead.created_at || lead.timestamp);
                    const status = (lead.status || '').toUpperCase();
                    const isRecent = leadDate >= threeMonthsAgo;
                    
                    // Controlla se lo status indica conversione REALE
                    const statusConverted = ['CONVERTED', 'CONTRACT_SIGNED', 'ACTIVE'].includes(status);
                    
                    // Controlla se le note indicano conversione REALE (non solo "inviato")
                    const note = (lead.note || lead.notes || '').toLowerCase();
                    const noteConverted = 
                        note.includes('firmato') ||           // Contratto firmato
                        note.includes('pagato') ||            // Pagamento ricevuto
                        note.includes('consegnato') ||        // Dispositivo consegnato
                        note.includes('attivo') ||            // Servizio attivo
                        note.includes('installato') ||        // Dispositivo installato
                        (note.includes('contratto') && note.includes('firmato')) ||  // "contratto firmato"
                        (note.includes('contratto') && note.includes('pagato'));     // "contratto pagato"
                    
                    // Lead è convertito SOLO se status O note indicano conversione REALE
                    const notConverted = !statusConverted && !noteConverted;
                    
                    return isRecent && notConverted;
                });
                
                // Ultimi 10 lead recenti non convertiti per la tabella (ordinati dal più recente)
                const leads = recentLeads
                    .sort((a, b) => {
                        const dateA = new Date(a.created_at || a.timestamp);
                        const dateB = new Date(b.created_at || b.timestamp);
                        return dateB - dateA; // DESC: più recenti prima
                    })
                    .slice(0, 10);

                // Popola tabella lead
                const tbody = document.getElementById('leadsTable');
                if (leads.length === 0) {
                    tbody.innerHTML = \`
                        <tr>
                            <td colspan="9" class="py-8 text-center text-gray-400">
                                Nessun lead trovato
                            </td>
                        </tr>
                    \`;
                } else {
                    tbody.innerHTML = leads.map(lead => {
                        // ✅ USA SERVIZIO E PREZZO DAL DATABASE
                        const servizio = lead.servizio || lead.tipoServizio || 'eCura PRO';
                        const piano = lead.piano || ((lead.note && lead.note.includes('Piano: AVANZATO')) ? 'AVANZATO' : 'BASE');
                        // Determina dispositivo in base al servizio
                        const servizioType = servizio ? servizio.replace('eCura ', '') : 'PRO';
                        const dispositivo = servizioType.includes('PREMIUM') ? 'SiDLY VITAL CARE' : 'SiDLY CARE PRO';
                        
                        // ✅ CALCOLO PREZZO CORRETTO: considera servizio + piano
                        let prezzoFallback = 480; // Default: PRO BASE
                        if (servizioType.includes('FAMILY')) {
                          prezzoFallback = piano === 'AVANZATO' ? 690 : 390;
                        } else if (servizioType.includes('PREMIUM')) {
                          prezzoFallback = piano === 'AVANZATO' ? 990 : 590;
                        } else {
                          prezzoFallback = piano === 'AVANZATO' ? 840 : 480;
                        }
                        const prezzo = lead.prezzo_anno || prezzoFallback;
                        
                        const statusClass = (lead.vuoleBrochure === 'Si') ? 'status-sent' : 'status-pending';
                        const statusText = (lead.vuoleBrochure === 'Si') ? 'Inviata brochure' : 'Da contattare';
                        const telefono = lead.telefono || 'N/A';
                        const date = new Date(lead.created_at).toLocaleString('it-IT', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                        });

                        return \`
                            <tr class="border-b border-gray-100 hover:bg-gray-50">
                                <td class="py-3 px-2 text-sm whitespace-nowrap">
                                    <code class="bg-gray-100 px-2 py-1 rounded text-xs" title="\${escapeHtml(lead.id)}">\${formatLeadId(lead.id)}</code>
                                </td>
                                <td class="py-3 px-2 text-sm min-w-[180px]">
                                    <div class="font-medium">\${escapeHtml(lead.nomeRichiedente)} \${escapeHtml(lead.cognomeRichiedente)}</div>
                                    <div class="text-xs text-gray-500">\${escapeHtml(lead.email)}</div>
                                </td>
                                <td class="py-3 px-2 text-sm text-gray-600" whitespace-nowrap><a href="tel:\${telefono}" class="hover:text-blue-600 hover:underline">\${telefono}</a></td>
                                <td class="py-3 px-2 text-sm font-medium text-purple-600" whitespace-nowrap>\${servizio}</td>
                                <td class="py-3 px-2 text-sm" whitespace-nowrap>\${piano}</td>
                                <td class="py-3 px-2 text-sm text-gray-600" whitespace-nowrap>\${dispositivo}</td>
                                <td class="py-3 px-2 text-sm font-bold text-green-600" whitespace-nowrap>€\${prezzo}</td>
                                <td class="py-3 px-2" whitespace-nowrap>
                                    <span class="status-badge \${statusClass}" whitespace-nowrap>\${statusText}</span>
                                </td>
                                <td class="py-3 px-2 text-xs text-gray-500" whitespace-nowrap>\${date}</td>
                            </tr>
                        \`;
                    }).join('');
                }

                // Salva tutti i lead per i grafici
                window.allLeadsData = allLeads;
                
                // Aggiorna grafici: servizi basati su ASSISTITI, piani basati su ASSISTITI
                updateServicesChart(assistiti);  // ⚠️ FIX: usa assistiti non lead
                updatePlansChart(allLeads);
                //                 updateChannelsDistribution(assistiti);  // Analizza solo assistiti attivi

                // Popola widget barre "Distribuzione per Fonte" (fonte/canale reali degli assistiti)
                updateFontesDistribution(assistiti);
                
                // Renderizza assistiti da API dedicata
                allAssistiti = assistiti;  // Salva per filtri
                renderAssistitiTable(assistiti);

                // Aggiorna timestamp
                document.getElementById('lastUpdate').textContent = \`Aggiornato: \${new Date().toLocaleTimeString('it-IT')}\`;

            } catch (error) {
                console.error('Errore caricamento dashboard:', error);
                // Mostra dettagli errore per debugging
                const errorMsg = error.message || 'Errore sconosciuto';
                document.getElementById('leadsTable').innerHTML = \`
                    <tr>
                        <td colspan="8" class="py-8 text-center text-red-500">
                            <i class="fas fa-exclamation-triangle text-3xl mb-2"></i>
                            <p class="font-bold">Errore nel caricamento dei dati</p>
                            <p class="text-xs mt-2">\${errorMsg}</p>
                            <button id="retryLoadDashboard" class="mt-3 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
                                <i class="fas fa-redo mr-2"></i>Riprova
                            </button>
                        </td>
                    </tr>
                \`;
                setTimeout(() => {
                    const retryBtn = document.getElementById('retryLoadDashboard');
                    if (retryBtn) retryBtn.addEventListener('click', loadDashboardData);
                }, 0);
            } finally {
                isLoading = false;
            }
        }

        
        function importFromChannel(channel) {
            if (confirm(\`📥 Vuoi importare i lead dal canale \${channel}?\\n\\nQuesta operazione:\n- Scaricherà i nuovi lead da \${channel}\n- Aggiornerà il database\n- Sincronizzerà i dati\\n\\nProcedi?\`)) {
                // Mostra loading
                const btn = event.target.closest('button');
                const originalHTML = btn.innerHTML;
                btn.disabled = true;
                btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Importazione...';
                
                fetch(\`/api/leads/import/\${channel.toLowerCase()}\`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' }
                })
                .then(res => res.json())
                .then(data => {
                    btn.disabled = false;
                    btn.innerHTML = originalHTML;
                    
                    if (data.success) {
                        alert("✅ Import completato!\\n\\nCanale: " + channel + "\\nLead importati: " + (data.count || 0) + "\\nTotale lead: " + (data.total || 0));
                        loadDashboardData(); // Ricarica dashboard
                    } else {
                        alert("❌ Errore import:\\n\\n" + (data.error || 'Errore sconosciuto'));
                    }
                })
                .catch(error => {
                    btn.disabled = false;
                    btn.innerHTML = originalHTML;
                    alert("❌ Errore di comunicazione:\\n\\n" + error.message);
                });
            }
        }

        function refreshData() {
            // Forza reset flag isLoading (equivalente a Cmd+Shift+R)
            isLoading = false;
            const icon = document.getElementById('refreshIcon');
            if (icon) icon.classList.add('rotating');
            loadDashboardData().finally(() => {
                setTimeout(() => { if (icon) icon.classList.remove('rotating'); }, 1000);
            });
        }
        window.refreshData = refreshData;

        function getDispositivoForService(servizio) {
            const dispositivi = {
                'FAMILY': 'SiDLY CARE PRO',
                'PRO': 'SiDLY CARE PRO',
                'PREMIUM': 'SiDLY VITAL CARE'
            };
            return dispositivi[servizio] || 'N/A';
        }

        function getPrezzoForService(servizio, piano) {
            const prezzi = {
                'FAMILY': { 'BASE': '390.00', 'AVANZATO': '690.00' },
                'PRO': { 'BASE': '480.00', 'AVANZATO': '840.00' },
                'PREMIUM': { 'BASE': '590.00', 'AVANZATO': '990.00' }
            };
            return prezzi[servizio]?.[piano] || '0.00';
        }

        function updateServicesChart(assistiti) {
            // Conta i servizi reali dal campo assistito.servizio
            const serviceCounts = {};
            assistiti.forEach(function(assistito) {
                var svc = assistito.servizio || 'eCura PRO';
                serviceCounts[svc] = (serviceCounts[svc] || 0) + 1;
            });

            const total = assistiti.length || 1;
            const colors = {
                'eCura PRO':     'bg-purple-500',
                'eCura PREMIUM': 'bg-green-500',
                'eCura FAMILY':  'bg-blue-500'
            };

            const sorted = Object.entries(serviceCounts).sort(function(a, b) { return b[1] - a[1]; });
            const html = sorted.map(function([service, count]) {
                const percentage = Math.round((count / total) * 100);
                const color = colors[service] || 'bg-gray-500';
                return '<div>' +
                    '<div class="flex items-center justify-between mb-1">' +
                        '<span class="text-sm font-medium text-gray-700">' + service + '</span>' +
                        '<span class="text-sm font-bold text-gray-900">' + count + ' (' + percentage + '%)</span>' +
                    '</div>' +
                    '<div class="w-full bg-gray-200 rounded-full h-2">' +
                        '<div class="' + color + ' h-2 rounded-full" style="width: ' + percentage + '%"></div>' +
                    '</div>' +
                    '</div>';
            }).join('');

            document.getElementById('servicesChart').innerHTML = html || '<p class="text-gray-400 text-sm">Nessun dato disponibile</p>';
        }

        function updatePlansChart(leads) {
            // USA SOLO ASSISTITI per conteggio piani (non tutti i lead)
            const assistitiResponse = fetch('/api/assistiti', { credentials: 'include' }).then(r => r.json()).then(data => {
                const assistiti = data.assistiti || [];
                const planCounts = { 'BASE': 0, 'AVANZATO': 0 };
                
                // Conta i piani reali basati sui contratti degli assistiti
                assistiti.forEach(assistito => {
                    const piano = assistito.piano || 'BASE';
                    if (piano === 'AVANZATO') {
                        planCounts.AVANZATO++;
                    } else {
                        planCounts.BASE++;
                    }
                });

                const total = assistiti.length || 1;
                const basePercentage = Math.round((planCounts.BASE / total) * 100);
                const avanzatoPercentage = Math.round((planCounts.AVANZATO / total) * 100);

                document.getElementById('plansChart').innerHTML = \`
                    <div>
                        <div class="flex items-center justify-between mb-1">
                            <span class="text-sm font-medium text-gray-700">BASE</span>
                            <span class="text-sm font-bold text-gray-900">\${planCounts.BASE} (\${basePercentage}%)</span>
                        </div>
                        <div class="w-full bg-gray-200 rounded-full h-2">
                            <div class="bg-blue-500 h-2 rounded-full" style="width: \${basePercentage}%"></div>
                        </div>
                    </div>
                    <div>
                        <div class="flex items-center justify-between mb-1">
                            <span class="text-sm font-medium text-gray-700">AVANZATO</span>
                            <span class="text-sm font-bold text-gray-900">\${planCounts.AVANZATO} (\${avanzatoPercentage}%)</span>
                        </div>
                        <div class="w-full bg-gray-200 rounded-full h-2">
                            <div class="bg-purple-500 h-2 rounded-full" style="width: \${avanzatoPercentage}%"></div>
                        </div>
                    </div>
                \`;
            });
        }
        
        // Funzione per formattare ID lead - mostra ID completo in formato LEAD-CANALE-NUMERO
        function formatLeadId(leadId) {
            if (!leadId) return 'N/A';
            const id = leadId.toString();
            
            // Mostra l'ID completo (formato LEAD-IRBEMA-xxxxx)
            return id;
        }
        
        function updateChannelsDistribution(assistiti) {
            // Analizza SOLO gli ASSISTITI ATTIVI per identificare il canale di provenienza
            const channelCounts = {};
            const channelColors = {
                'Irbema': 'bg-blue-500',
                'Excel': 'bg-green-500',
                'Web': 'bg-indigo-600',
                'Networking': 'bg-purple-500',
                'AON': 'bg-orange-500',
                'DoubleYou': 'bg-pink-500'
            };
            
            assistiti.forEach(assistito => {
                let canale = 'Web'; // Default
                
                // Estrai info assistito - prova vari nomi campo
                const leadId = (assistito.id || '').toString().toUpperCase();
                const email = (
                    assistito.email || 
                    assistito.email || 
                    assistito.email_richiedente ||
                    assistito.emailrichiedente ||
                    ''
                ).toLowerCase().trim();
                const nomeCompleto = \`\${escapeHtml(assistito.nomeRichiedente || assistito.nome_richiedente || assistito.nome || '')} \${escapeHtml(assistito.cognomeRichiedente || assistito.cognome_richiedente || assistito.cognome || '')}\`.trim().toLowerCase();
                const canaleField = (assistito.canale || assistito.origine || '').toLowerCase();
                
                // ⚡ MAPPATURA BASATA SU DATI REALI: Identifica canale da nome assistito
                // PRIORITÀ 1: Laura Calvi = Networking (unico caso da stefania.rocca@ecura.it)
                if (nomeCompleto.includes('laura calvi') || 
                    email.includes('stefania.rocca@ecura.it')) {
                    canale = 'Networking';
                    console.log('✅ Networking:', nomeCompleto);
                }
                // PRIORITÀ 2: Tutti gli altri assistiti attivi = Irbema (da Excel colonna F: info@irbema.com)
                // Lista verificata dall'Excel: Elena Saglia, Paolo Magri, Caterina D'Alterio, 
                // Simona Pizzutto, Elisabetta Cattini, e gli assistiti attuali nel DB
                else if (
                    nomeCompleto.includes('elena') || nomeCompleto.includes('saglia') ||
                    nomeCompleto.includes('paolo') || nomeCompleto.includes('magri') ||
                    nomeCompleto.includes('caterina') || nomeCompleto.includes('alterio') ||
                    nomeCompleto.includes('simona') || nomeCompleto.includes('pizzutto') ||
                    nomeCompleto.includes('elisabetta') || nomeCompleto.includes('cattini') ||
                    nomeCompleto.includes('giuliana') || nomeCompleto.includes('balzarotti') ||
                    nomeCompleto.includes('rita') || nomeCompleto.includes('pennacchio') ||
                    nomeCompleto.includes('maria') || nomeCompleto.includes('capone') ||
                    nomeCompleto.includes('giuseppina') || nomeCompleto.includes('cozzi') ||
                    nomeCompleto.includes('eileen') || nomeCompleto.includes('king')
                ) {
                    canale = 'Irbema';
                    console.log('✅ Irbema:', nomeCompleto, '(da mappatura Excel)');
                }
                // PRIORITÀ 3: Altri canali (Excel, AON, DoubleYou) - solo se campo canale popolato
                else if (canaleField.includes('excel') || leadId.includes('LEAD-EXCEL')) {
                    canale = 'Excel';
                } else if (canaleField.includes('aon')) {
                    canale = 'AON';
                } else if (canaleField.includes('doubleyou') || canaleField.includes('double')) {
                    canale = 'DoubleYou';
                } else if (canaleField.includes('network')) {
                    canale = 'Networking';
                } else {
                    // Se non riconosciuto, rimane Web (default)
                    console.log('⚠️  Web (default):', nomeCompleto);
                }
                
                channelCounts[canale] = (channelCounts[canale] || 0) + 1;
            });
            
            // DEBUG: Mostra distribuzione finale
            console.log('📊 Distribuzione Canali:', channelCounts);
            
            const total = assistiti.length || 1;
            let html = '';
            
            // Ordina per count discendente
            const sortedChannels = Object.entries(channelCounts).sort((a, b) => b[1] - a[1]);
            
            if (sortedChannels.length === 0) {
                html = '<p class="text-gray-400 text-sm text-center py-4">Nessun dato disponibile</p>';
            } else {
                sortedChannels.forEach(([canale, count]) => {
                    const percentage = Math.round((count / total) * 100);
                    const color = channelColors[canale] || 'bg-gray-500';
                    
                    html += \`
                        <div>
                            <div class="flex items-center justify-between mb-1">
                                <span class="text-sm font-medium text-gray-700">\${canale}</span>
                                <span class="text-sm font-bold text-gray-900">\${count} (\${percentage}%)</span>
                            </div>
                            <div class="w-full bg-gray-200 rounded-full h-2">
                                <div class="\${color} h-2 rounded-full" style="width: \${percentage}%"></div>
                            </div>
                        </div>
                    \`;
                });
            }
            
            document.getElementById('channelsDistribution').innerHTML = html;
        }

        // ⚠️ DEPRECATA — non usare allLeads per i contatori eCura (possono essere incompleti)
        // Usa renderFontesDistributionFromApi() che legge direttamente dall'API channel-stats
        function updateFontesDistribution(assistiti) {
            // Distribuzione per fonte basata SOLO sugli assistiti attivi (totale = n. assistiti)
            renderFontesDistributionFromAssistiti(assistiti);
        }

        // Renderizza "Distribuzione per Fonte" basata SOLO sugli assistiti attivi.
        // Usa i campi reali fonte/canale_acquisizione dal DB (via API assistiti con JOIN leads).
        // Totale = numero assistiti (non tutti i lead).
        function renderFontesDistributionFromAssistiti(assistiti) {
            const fonteColors = {
                'Privati Irbema':              'bg-blue-500',
                'Networking':                  'bg-purple-500',
                'eCura — Google':              'bg-red-500',
                'eCura — Meta (FB/IG)':        'bg-indigo-500',
                'eCura — Diretto':             'bg-green-500',
                'eCura — Altro':               'bg-yellow-500',
                'eCura — Landing':             'bg-emerald-500',
                'eCura — Landing (Meta)':      'bg-emerald-600',
                'eCura — Landing (Google)':    'bg-emerald-400',
                'eCura — Landing (Diretto)':   'bg-teal-500',
                'eCura — Landing (Altro)':     'bg-teal-400',
                'Altro':                       'bg-gray-400'
            };

            var fonteCounts = {};
            (assistiti || []).forEach(function(assistito) {
                var fonte           = (assistito.fonte || '').trim();
                var canale          = (assistito.canale_acquisizione || '').trim().toUpperCase();
                var leadId          = (assistito.lead_id || assistito.id || '').toString().toUpperCase();
                var etichetta       = 'Altro';

                // Priorità 1: landing proprietaria (dettaglio_fonte = 'ecura_landing')
                var dettaglio = (assistito.dettaglio_fonte || '').trim();
                if (dettaglio === 'ecura_landing') {
                    if (canale === 'META')    etichetta = 'eCura — Landing (Meta)';
                    else if (canale === 'GOOGLE')  etichetta = 'eCura — Landing (Google)';
                    else if (canale === 'DIRETTO') etichetta = 'eCura — Landing (Diretto)';
                    else if (canale === 'ALTRO')   etichetta = 'eCura — Landing (Altro)';
                    else                           etichetta = 'eCura — Landing';
                }
                // Priorità 2: canale_acquisizione (META/GOOGLE/DIRETTO/ALTRO) — Form eCura classico
                else if (canale === 'GOOGLE') {
                    etichetta = 'eCura — Google';
                } else if (canale === 'META') {
                    etichetta = 'eCura — Meta (FB/IG)';
                } else if (canale === 'DIRETTO') {
                    etichetta = 'eCura — Diretto';
                } else if (canale === 'ALTRO') {
                    etichetta = 'eCura — Altro';
                }
                // Priorità 3: campo fonte dal lead
                else if (fonte === 'Privati IRBEMA' || fonte === 'B2B IRBEMA' || fonte === 'Privati Irbema' || leadId.includes('IRBEMA')) {
                    etichetta = 'Privati Irbema';
                } else if (fonte === 'NETWORKING' || fonte === 'Networking' || fonte.toLowerCase().includes('network')) {
                    etichetta = 'Networking';
                } else if (fonte === 'Sito www.eCura.it') {
                    etichetta = 'eCura — Diretto';
                } else if (fonte === 'eCura — Google') {
                    etichetta = 'eCura — Google';
                } else if (fonte === 'eCura — Diretto') {
                    etichetta = 'eCura — Diretto';
                } else if (fonte === 'eCura — Meta (FB/IG)') {
                    etichetta = 'eCura — Meta (FB/IG)';
                } else if (fonte.includes('eCura') || fonte.includes('Form')) {
                    etichetta = 'eCura — Altro';
                } else if (fonte !== '') {
                    etichetta = fonte; // Mostra la fonte così come è nel DB
                }

                fonteCounts[etichetta] = (fonteCounts[etichetta] || 0) + 1;
            });

            console.log('📊 Distribuzione Fonti (assistiti, campi DB):', fonteCounts);

            var total = (assistiti || []).length || 1;
            var sortedFontes = Object.entries(fonteCounts).sort(function(a, b) { return b[1] - a[1]; });

            var html = '';
            if (sortedFontes.length === 0) {
                html = '<p class="text-gray-400 text-sm text-center py-4">Nessun dato disponibile</p>';
            } else {
                sortedFontes.forEach(function([fonte, count]) {
                    var percentage = Math.round((count / total) * 100);
                    var color = fonteColors[fonte] || 'bg-gray-500';
                    html += '<div>' +
                        '<div class="flex items-center justify-between mb-1">' +
                            '<span class="text-sm font-medium text-gray-700">' + fonte + '</span>' +
                            '<span class="text-sm font-bold text-gray-900">' + count + ' (' + percentage + '%)</span>' +
                        '</div>' +
                        '<div class="w-full bg-gray-200 rounded-full h-2">' +
                            '<div class="' + color + ' h-2 rounded-full" style="width: ' + percentage + '%"></div>' +
                        '</div>' +
                        '</div>';
                });
            }

            var el = document.getElementById('fontesDistribution');
            if (el) el.innerHTML = html;
        }

        // ========== eCURA CHANNEL STATS ==========
        async function loadEcuraChannelStats() {
            try {
                const res = await fetch('/api/leads/channel-stats');
                const data = await res.json();
                if (!data.success) return;

                const { totalEcura, meta, google, diretto, altro, nonTracciato } = data;

                // 6 box: Totale | Meta | Google | Diretto | Altro | Non tracciato
                const boxes = [
                    { label: 'Totale Form eCura',    value: totalEcura,    color: 'bg-blue-100 text-blue-700',     border: 'border-blue-300',   icon: 'fa-file-alt' },
                    { label: 'Meta (FB/IG Ads)',     value: meta,          color: 'bg-indigo-100 text-indigo-700', border: 'border-indigo-300', icon: 'fa-hashtag' },
                    { label: 'Google',               value: google,        color: 'bg-red-100 text-red-700',       border: 'border-red-300',    icon: 'fa-search' },
                    { label: 'Diretto',              value: diretto,       color: 'bg-green-100 text-green-700',   border: 'border-green-300',  icon: 'fa-mouse-pointer' },
                    { label: 'Altro',                value: altro,         color: 'bg-yellow-100 text-yellow-700', border: 'border-yellow-300', icon: 'fa-share-alt' },
                    { label: 'Non tracciato',        value: nonTracciato,  color: 'bg-gray-100 text-gray-500',     border: 'border-gray-300',   icon: 'fa-minus-circle' },
                ];

                const html = boxes.map(b => \`
                    <div class="flex flex-col items-center justify-center rounded-lg p-4 border-2 \${b.border} \${b.color}">
                        <i class="fas \${b.icon} text-2xl mb-2 opacity-70"></i>
                        <span class="text-3xl font-extrabold">\${b.value}</span>
                        <span class="text-xs font-semibold mt-1 text-center">\${b.label}</span>
                    </div>
                \`).join('');

                // Aggiorna griglia (6 colonne)
                const grid = document.getElementById('ecuraChannelGrid');
                if (grid) {
                    grid.className = 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4';
                    grid.innerHTML = html;
                }

                const upd = document.getElementById('ecuraChannelUpdated');
                if (upd) upd.textContent = 'Aggiornato: ' + new Date().toLocaleTimeString('it-IT');
            } catch (err) {
                console.warn('⚠️ loadEcuraChannelStats error:', err);
            }
        }

        // ✅ Esponi globalmente per auto-import script e trigger esterni
        window.loadEcuraChannelStats = loadEcuraChannelStats;

        async function syncEcuraChannels() {
            // ✅ Ricalcola statistiche canali eCura (non chiama più HubSpot)
            try {
                await loadEcuraChannelStats();
                console.log('✅ Canali eCura sincronizzati (dashboard operativa)');
            } catch (e) {
                console.error('❌ Errore sync canali:', e);
            }
        }
        window.syncEcuraChannels = syncEcuraChannels;

        // ========== CRUD ASSISTITI (DEFINITE PRIMA DI renderAssistitiTable) ==========
        
        async function viewAssistito(id) {
            try {
                const response = await fetch('/api/assistiti?id=' + id);
                const data = await response.json();
                
                if (data.success && data.assistiti && data.assistiti.length > 0) {
                    const assistito = data.assistiti[0];
                    
                    // Mostra modal dettagli assistito
                    alert("📋 Dettagli Assistito\\n\\n" +
                        'Nome: ' + (assistito.nome_assistito || '') + ' ' + (assistito.cognome_assistito || '') + "\\n" +
                        'Caregiver: ' + (assistito.nome_caregiver || 'N/A') + ' ' + (assistito.cognome_caregiver || '') + "\\n" +
                        'Parentela: ' + (assistito.parentela_caregiver || 'N/A') + "\\n" +
                        'IMEI: ' + (assistito.imei || 'N/A') + "\\n" +
                        'Email: ' + (assistito.email || 'N/A') + "\\n" +
                        'Telefono: ' + (assistito.telefono || 'N/A') + "\\n" +
                        'Piano: ' + (assistito.piano || 'BASE') + "\\n" +
                        'Contratto: ' + (assistito.codice_contratto || 'Nessuno') + "\\n" +
                        'Status: ' + (assistito.contratto_status || assistito.status || 'N/A')
                    );
                } else {
                    alert('❌ Assistito non trovato');
                }
            } catch (error) {
                alert('❌ Errore: ' + error.message);
            }
        }
        window.viewAssistito = viewAssistito;  // Esponi globalmente
        
        async function editAssistito(id) {
            try {
                const response = await fetch('/api/assistiti?id=' + id);
                const data = await response.json();
                
                if (data.success && data.assistiti && data.assistiti.length > 0) {
                    const assistito = data.assistiti[0];
                    
                    // Richiedi nuovi dati
                    const nuovoNome = prompt('Nome Assistito:', assistito.nome_assistito || '');
                    if (!nuovoNome) return;
                    
                    const nuovoCognome = prompt('Cognome Assistito:', assistito.cognome_assistito || '');
                    if (!nuovoCognome) return;
                    
                    const nuovaEmail = prompt('Email:', assistito.email || '');
                    const nuovoTelefono = prompt('Telefono:', assistito.telefono || '');
                    const nuovoIMEI = prompt('IMEI Dispositivo:', assistito.imei || '');
                    
                    const caregiverNome = prompt('Nome Caregiver:', assistito.nome_caregiver || '');
                    const caregiverCognome = prompt('Cognome Caregiver:', assistito.cognome_caregiver || '');
                    const parentela = prompt('Parentela Caregiver:', assistito.parentela_caregiver || '');
                    
                    // Aggiorna
                    const updateResponse = await fetch(\`/api/assistiti/\${id}\`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            nome_assistito: nuovoNome,
                            cognome_assistito: nuovoCognome,
                            nome_caregiver: caregiverNome,
                            cognome_caregiver: caregiverCognome,
                            parentela_caregiver: parentela,
                            email: nuovaEmail,
                            telefono: nuovoTelefono,
                            imei: nuovoIMEI
                        })
                    });
                    
                    const result = await updateResponse.json();
                    
                    if (result.success) {
                        alert('✅ Assistito aggiornato con successo!');
                        loadDashboardData(); // Ricarica dashboard
                    } else {
                        alert('❌ Errore: ' + result.error);
                    }
                } else {
                    alert('❌ Assistito non trovato');
                }
            } catch (error) {
                alert('❌ Errore: ' + error.message);
            }
        }
        window.editAssistito = editAssistito;  // Esponi globalmente
        
        async function deleteAssistito(id) {
            // Trova l'assistito nell'array globale per ottenere il nome
            const assistito = allAssistiti.find(a => a.id === id);
            const nome = assistito ? 
                (assistito.nome || ((assistito.nome_assistito || '') + ' ' + (assistito.cognome_assistito || '')).trim() || 'questo assistito') 
                : 'questo assistito';
            
            if (!confirm("⚠️ Sei sicuro di voler eliminare l'assistito " + nome + "?\\n\\nQuesta azione non può essere annullata!")) {
                return;
            }
            
            try {
                const response = await fetch(\`/api/assistiti/\${id}\`, {
                    method: 'DELETE'
                });
                
                const result = await response.json();
                
                if (result.success) {
                    alert('✅ Assistito ' + nome + ' eliminato con successo!');
                    loadDashboardData(); // Ricarica dashboard
                } else {
                    alert('❌ Errore: ' + result.error);
                }
            } catch (error) {
                alert('❌ Errore: ' + error.message);
            }
        }
        window.deleteAssistito = deleteAssistito;  // Esponi globalmente
        
        async function editAssistito(id) {
            try {
                const response = await fetch('/api/assistiti?id=' + id);
                const data = await response.json();
                
                if (data.success && data.assistiti && data.assistiti.length > 0) {
                    const assistito = data.assistiti[0];
                    
                    // Verifica che il modal esista
                    const modal = document.getElementById('editAssistitoModal');
                    if (!modal) {
                        console.error('Modal editAssistitoModal non trovato');
                        alert('❌ Errore: Modal non trovato. Ricaricare la pagina.');
                        return;
                    }
                    
                    // Popola form modal con controlli
                    const setValueSafe = (id, value) => {
                        const el = document.getElementById(id);
                        if (el) el.value = value || '';
                        else console.warn(\`Elemento \${id} non trovato\`);
                    };
                    
                    setValueSafe('editAssistitoId', id);
                    setValueSafe('editNomeAssistito', assistito.nome_assistito);
                    setValueSafe('editCognomeAssistito', assistito.cognome_assistito);
                    setValueSafe('editEmailAssistito', assistito.email);
                    setValueSafe('editTelefonoAssistito', assistito.telefono);
                    setValueSafe('editIMEI', assistito.imei);
                    setValueSafe('editServizioAssistito', assistito.servizio || 'eCura PRO');
                    setValueSafe('editNomeCaregiver', assistito.nome_caregiver);
                    setValueSafe('editCognomeCaregiver', assistito.cognome_caregiver);
                    setValueSafe('editParentela', assistito.parentela_caregiver);
                    setValueSafe('editPianoAssistito', assistito.piano || 'BASE');
                    
                    // Aggiorna prezzi dinamicamente
                    setTimeout(() => updatePrezziServizio(), 100);
                    
                    // Mostra modal
                    modal.classList.remove('hidden');
                } else {
                    alert('❌ Assistito non trovato');
                }
            } catch (error) {
                console.error('Errore editAssistito:', error);
                alert('❌ Errore: ' + error.message);
            }
        }
        window.editAssistito = editAssistito;  // Esponi globalmente
        
        async function saveEditAssistito() {
            const id = document.getElementById('editAssistitoId').value;
            const nomeAssistito = document.getElementById('editNomeAssistito').value;
            const cognomeAssistito = document.getElementById('editCognomeAssistito').value;
            const email = document.getElementById('editEmailAssistito').value;
            const telefono = document.getElementById('editTelefonoAssistito').value;
            const imei = document.getElementById('editIMEI').value;
            const servizio = document.getElementById('editServizioAssistito').value;
            const nomeCaregiver = document.getElementById('editNomeCaregiver').value;
            const cognomeCaregiver = document.getElementById('editCognomeCaregiver').value;
            const parentela = document.getElementById('editParentela').value;
            const piano = document.getElementById('editPianoAssistito').value;
            
            // DEBUG: Log dei dati raccolti
            console.log('📝 SAVE EDIT ASSISTITO:', {
                id,
                nomeAssistito,
                cognomeAssistito,
                servizio,
                piano,
                email,
                telefono,
                imei
            });
            
            if (!nomeAssistito || !cognomeAssistito) {
                alert('⚠️ Campi obbligatori: Nome e Cognome');
                return;
            }

            // IMEI: invia null se vuoto (colonna UNIQUE - stringa vuota causa conflitto)
            const imeiPulito = imei && imei.trim() !== '' ? imei.trim() : null;
            
            const payload = {
                nome_assistito: nomeAssistito,
                cognome_assistito: cognomeAssistito,
                email: email,
                telefono: telefono,
                imei: imeiPulito,
                servizio: servizio,
                nome_caregiver: nomeCaregiver,
                cognome_caregiver: cognomeCaregiver,
                parentela_caregiver: parentela,
                piano: piano
            };
            
            console.log('📤 PAYLOAD INVIATO:', payload);
            
            try {
                const response = await fetch(\`/api/assistiti/\${id}\`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                
                const result = await response.json();
                console.log('📥 RISPOSTA SERVER:', result);
                
                if (result.success) {
                    alert('✅ Assistito aggiornato con successo!');
                    closeModal('editAssistitoModal');
                    loadDashboardData();
                } else {
                    alert('❌ Errore: ' + result.error);
                    console.error('❌ Dettagli errore:', result);
                }
            } catch (error) {
                alert('❌ Errore: ' + error.message);
                console.error('❌ Errore catch:', error);
            }
        }
        window.saveEditAssistito = saveEditAssistito;
        
        // Tabella prezzi eCura (1° anno)
        const PREZZI_ECURA = {
            'eCura FAMILY': { BASE: 390, AVANZATO: 690, rinnovo_BASE: 200, rinnovo_AVANZATO: 500 },
            'eCura PRO': { BASE: 480, AVANZATO: 840, rinnovo_BASE: 240, rinnovo_AVANZATO: 600 },
            'eCura PREMIUM': { BASE: 590, AVANZATO: 990, rinnovo_BASE: 300, rinnovo_AVANZATO: 750 }
        };
        
        function updatePrezziServizio() {
            const servizio = document.getElementById('editServizioAssistito')?.value || 'eCura PRO';
            const piano = document.getElementById('editPianoAssistito')?.value || 'BASE';
            const prezzoInfo = document.getElementById('prezzoInfo');
            
            if (!prezzoInfo) return;
            
            const prezzi = PREZZI_ECURA[servizio];
            if (!prezzi) return;
            
            const prezzoAnno1 = prezzi[piano];
            const prezzoRinnovo = prezzi['rinnovo_' + piano];
            
            prezzoInfo.innerHTML = 
                '<div class="bg-blue-50 border border-blue-200 rounded-lg p-3">' +
                    '<div class="flex justify-between items-center">' +
                        '<span class="font-semibold text-blue-900">1° Anno:</span>' +
                        '<span class="text-xl font-bold text-blue-600">€' + prezzoAnno1 + '</span>' +
                    '</div>' +
                    '<div class="flex justify-between items-center mt-1">' +
                        '<span class="text-sm text-gray-600">Rinnovo (dal 2° anno):</span>' +
                        '<span class="font-semibold text-gray-700">€' + prezzoRinnovo + '/anno</span>' +
                    '</div>' +
                '</div>';
            
            // Aggiorna anche il testo delle opzioni
            const pianoSelect = document.getElementById('editPianoAssistito');
            if (pianoSelect) {
                pianoSelect.innerHTML = 
                    '<option value="BASE" data-prezzo="' + prezzi.BASE + '">BASE - €' + prezzi.BASE + '/anno</option>' +
                    '<option value="AVANZATO" data-prezzo="' + prezzi.AVANZATO + '">AVANZATO - €' + prezzi.AVANZATO + '/anno</option>';
                pianoSelect.value = piano; // Ripristina selezione
            }
        }
        window.updatePrezziServizio = updatePrezziServizio;
        
        function closeModal(modalId) {
            document.getElementById(modalId).classList.add('hidden');
            document.body.style.overflow = 'auto';
        }
        window.closeModal = closeModal;

        function renderAssistitiTable(assistiti) {
            const tbody = document.getElementById('assistitiTable');
            
            // Aggiorna contatore
            document.getElementById('assistitiCount').textContent = assistiti.length;
            
            if (assistiti.length === 0) {
                tbody.innerHTML = '<tr>' +
                    '<td colspan="10" class="py-8 text-center text-gray-400">' +
                        '<i class="fas fa-users text-3xl mb-2"></i><br>' +
                        'Nessun assistito attivo trovato' +
                    '</td>' +
                '</tr>';
                return;
            }
            
            tbody.innerHTML = assistiti.map(assistito => {
                // Dati assistito reali con nuovi campi
                const nomeAssistito = assistito.nome_assistito || '';
                const cognomeAssistito = assistito.cognome_assistito || '';
                const nomeCompleto = assistito.nome || (nomeAssistito + ' ' + cognomeAssistito).trim() || 'N/A';
                const caregiverNome = assistito.nome_caregiver || '';
                const caregiverCognome = assistito.cognome_caregiver || '';
                const caregiver = (caregiverNome + ' ' + caregiverCognome).trim() || 'N/A';
                const parentela = assistito.parentela_caregiver || 'N/A';
                const imei = assistito.imei || 'N/A';
                const email = assistito.email || 'N/A';
                const telefono = assistito.telefono || 'N/A';
                const servizio = assistito.servizio || 'eCura PRO';
                const piano = assistito.piano || 'BASE';
                
                // Calcola prezzo dinamico con sconto
                const PREZZI_ECURA_TABLE = {
                    'eCura FAMILY': { BASE: 390, AVANZATO: 690 },
                    'eCura PRO': { BASE: 480, AVANZATO: 840 },
                    'eCura PREMIUM': { BASE: 590, AVANZATO: 990 }
                };
                const prezzoListino = PREZZI_ECURA_TABLE[servizio]?.[piano] || 480;
                const prezzoScontato = assistito.prezzo_scontato ? Number(assistito.prezzo_scontato) : 0;
                const hasSconto = !!(assistito.codice_sconto && prezzoScontato > 0 && prezzoScontato < prezzoListino);
                const prezzoAnno = hasSconto ? prezzoScontato : prezzoListino;
                
                const status = assistito.status || 'ATTIVO';
                const codice = assistito.codice_contratto || assistito.codice || 'N/A';
                const assistitoId = assistito.id;
                
                // Status badge colors
                const statusColors = {
                    'ATTIVO': 'bg-green-100 text-green-700',
                    'FIRMATO': 'bg-green-100 text-green-700',
                    'INVIATO': 'bg-blue-100 text-blue-700',
                    'CONVERTITO': 'bg-purple-100 text-purple-700'
                };
                const statusColor = statusColors[status] || 'bg-gray-100 text-gray-700';
                
                // Piano badge colors
                const pianoColor = piano === 'AVANZATO' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700';
                
                // IVA flag (from leads JOIN) — priorità: esente 0% > agevolata 4% > standard 22%
                const ivaEsenteAssistito   = assistito.iva_esente    == 1 || assistito.iva_esente    === true;
                const ivaAgevolataAssistito = !ivaEsenteAssistito && (assistito.iva_agevolata == 1 || assistito.iva_agevolata === true);
                const rowBg = ivaEsenteAssistito ? 'bg-green-50 hover:bg-green-100' : ivaAgevolataAssistito ? 'bg-blue-50 hover:bg-blue-100' : 'hover:bg-gray-50';
                const ivaBadgeCell = ivaEsenteAssistito
                    ? '<span class="inline-flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-700 text-xs font-semibold rounded-full" title="Esente IVA — art. 10 n. 18 d.P.R. 633/1972">🏥 0%</span>'
                    : ivaAgevolataAssistito
                    ? '<span class="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full" title="IVA agevolata 4% — Legge 104, disabilità 100%">⚕️ 4%</span>'
                    : '<span class="inline-flex items-center px-2 py-0.5 bg-gray-100 text-gray-500 text-xs rounded-full">22%</span>';
                const prezzoCellClass = ivaEsenteAssistito ? 'text-green-700' : ivaAgevolataAssistito ? 'text-blue-600' : 'text-green-600';
                
                return '<tr class="border-b border-gray-100 ' + rowBg + '">' +
                    '<td class="py-3 px-2">' +
                        '<div class="font-semibold text-sm text-gray-800">' + nomeCompleto + '</div>' +
                        '<div class="text-xs text-gray-500 mt-1">' +
                            '<i class="fas fa-user-friends mr-1"></i>' + caregiver + ' (' + parentela + ')' +
                        '</div>' +
                    '</td>' +
                    '<td class="py-3 px-2 text-center">' +
                        '<code class="bg-gray-100 px-2 py-1 rounded font-mono text-xs">' + imei + '</code>' +
                    '</td>' +
                    '<td class="py-3 px-2 text-sm text-gray-700">' +
                        '<div><i class="fas fa-envelope text-gray-400 mr-1"></i>' + email + '</div>' +
                    '</td>' +
                    '<td class="py-3 px-2 text-sm text-gray-700">' +
                        '<div><i class="fas fa-phone text-gray-400 mr-1"></i>' + telefono + '</div>' +
                    '</td>' +
                    '<td class="py-3 px-2 text-center">' +
                        '<span class="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded-full">' + servizio + '</span>' +
                    '</td>' +
                    '<td class="py-3 px-2 text-center">' +
                        '<span class="px-3 py-1 ' + pianoColor + ' text-xs font-medium rounded-full">' + piano + '</span>' +
                    '</td>' +
                    '<td class="py-3 px-2 text-center">' +
                        (hasSconto
                            ? '<div class="font-bold ' + prezzoCellClass + ' text-base" title="Listino €' + prezzoListino + ' — Sconto applicato: ' + (assistito.codice_sconto || '') + '">€' + prezzoAnno + ' <span class="text-green-500 text-xs font-semibold" title="Sconto applicato">●</span></div>'
                            : '<div class="font-bold ' + prezzoCellClass + ' text-base">€' + prezzoAnno + '</div>'
                        ) +
                        '<div class="text-xs text-gray-500">/anno</div>' +
                    '</td>' +
                    '<td class="py-3 px-2 text-center">' +
                        ivaBadgeCell +
                    '</td>' +
                    '<td class="py-3 px-2 text-center">' +
                        '<span class="px-3 py-1 ' + statusColor + ' text-xs font-medium rounded-full">' + status + '</span>' +
                    '</td>' +
                    '<td class="py-3 px-2 text-center">' +
                        '<div class="flex justify-center gap-1">' +
                            '<button onclick="window.viewAssistito(' + assistitoId + ')" class="text-blue-600 hover:text-blue-800 hover:bg-blue-50 p-1 rounded transition text-sm" title="Visualizza">' +
                                '<i class="fas fa-eye"></i>' +
                            '</button>' +
                            '<button onclick="window.editAssistito(' + assistitoId + ')" class="text-yellow-600 hover:text-yellow-800 hover:bg-yellow-50 p-1 rounded transition text-sm" title="Modifica">' +
                                '<i class="fas fa-edit"></i>' +
                            '</button>' +
                            ((assistito.imei && status === 'ATTIVO')
                                ? '<button id="sidlyBtn_' + assistitoId + '" onclick="window.syncSidly(' + assistitoId + ')" class="hover:bg-gray-100 p-1 rounded transition text-sm" style="color:#0d9488" title="Carica su SiDLY: mostra prima cosa cambierebbe (non scrive nulla)"><i class="fas fa-cloud-upload-alt"></i></button>'
                                : '') +
                            '<button onclick="window.deleteAssistito(' + assistitoId + ')" class="text-red-600 hover:text-red-800 hover:bg-red-50 p-1 rounded transition text-sm" title="Elimina">' +
                                '<i class="fas fa-trash"></i>' +
                            '</button>' +
                        '</div>' +
                    '</td>' +
                '</tr>';
            }).join('');
        }

        // ========== "Carica su SiDLY": sincronizzazione gentile del singolo assistito ==========
        function sidlyPanel(html) {
            var el = document.getElementById('sidlyPanel');
            if (!el) {
                el = document.createElement('div');
                el.id = 'sidlyPanel';
                el.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,.5);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px';
                document.body.appendChild(el);
            }
            el.innerHTML = '<div style="background:#fff;border-radius:12px;max-width:1040px;width:100%;max-height:85vh;overflow:auto;padding:20px;font-size:14px">' + html +
                '<div style="text-align:right;margin-top:16px"><button onclick="window.closeSidlyPanel()" class="px-4 py-2 bg-gray-200 rounded text-sm">Chiudi</button></div></div>';
            el.style.display = 'flex';
        }
        window.closeSidlyPanel = function () {
            var el = document.getElementById('sidlyPanel');
            if (!el) return;
            var p = window.__sidlyPending;
            var nSel = el.querySelectorAll('select[data-chiave]').length ? Array.prototype.filter.call(el.querySelectorAll('select[data-chiave]'), function (x) { return x.value; }).length : 0;
            var nPend = p && p.opts && p.opts.scelte ? p.opts.scelte.length : 0;
            if ((nSel || nPend) && !window.confirm('Hai scelto ' + (nSel || nPend) + ' modifiche che NON sono state ancora scritte. Se chiudi ora non viene cambiato nulla. Chiudere comunque?')) return;
            el.style.display = 'none';
        };

        // Pulsanti con stile inline: il Tailwind 2 della Dashboard non ha il colore teal (testo bianco su sfondo bianco)
        var SIDLY_BTN = 'padding:8px 14px;border:0;border-radius:6px;color:#fff;font-size:14px;font-weight:600;cursor:pointer;background:';
        var SIDLY_BARRA = 'margin-top:14px;padding:10px 0;border-top:1px solid #e5e7eb;position:sticky;bottom:-20px;background:#fff;';
        function sidlyList(title, rows) {
            if (!rows || !rows.length) return '';
            return '<div style="margin-top:12px"><div style="font-weight:600;margin-bottom:4px">' + title + '</div><ul style="margin:0;padding-left:18px">' +
                rows.map(function (r) { return '<li style="margin-bottom:2px">' + r + '</li>'; }).join('') + '</ul></div>';
        }

        // Tabella orizzontale: SiDLY | CRM | scelta per riga. Default di ogni riga: nessuna modifica.
        var SIDLY_STATI = {
            uguale: { c: '#15803d', bg: '', t: '&#10003; uguale' },
            diverso: { c: '#1d4ed8', bg: '#eff6ff', t: '&#9888; diverso' },
            solo_sidly: { c: '#6b7280', bg: '', t: 'solo su SiDLY' },
            solo_crm: { c: '#7c3aed', bg: '#f5f3ff', t: 'solo nel CRM' },
            non_sincronizzato: { c: '#6b7280', bg: '', t: 'non sincronizzato' },
            non_verificato: { c: '#6b7280', bg: '#f3f4f6', t: '? non verificabile' }
        };
        function sidlyCell(v, assente, etichettaAssente) {
            if (assente) return '<i style="color:#9ca3af">' + etichettaAssente + '</i>';
            if (v === undefined || v === null || v === '') return '<i style="color:#9ca3af">vuoto</i>';
            return escapeHtml(String(v));
        }
        function sidlySelect(x) {
            var o = '<option value="">nessuna modifica</option>';
            if (x.verso.indexOf('crm') >= 0) o += '<option value="crm">vale il CRM &rarr; scrivi su SiDLY</option>';
            if (x.verso.indexOf('sidly') >= 0) o += '<option value="sidly">vale SiDLY &rarr; scrivi nel CRM</option>';
            return '<select onchange="window.sidlyAggiorna()" data-chiave="' + escapeHtml(x.chiave) + '" data-sidly="' + escapeHtml(x.sidly) + '" data-crm="' + escapeHtml(x.crm) + '" style="width:100%;font-size:12px;padding:3px;border:1px solid #9ca3af;border-radius:4px;background:#fff">' + o + '</select>';
        }
        function sidlyConfronto(righe) {
            if (!righe || !righe.length) return '';
            var th = 'padding:6px 8px;text-align:left;position:sticky;top:0;background:#f3f4f6;border-bottom:2px solid #d1d5db;';
            var h = '<div style="margin-top:12px;border:1px solid #d1d5db;border-radius:8px;overflow:auto;max-height:55vh">' +
                '<table style="width:100%;border-collapse:collapse;font-size:13px;table-layout:fixed">' +
                '<colgroup><col style="width:20%"><col style="width:27%"><col style="width:27%"><col style="width:26%"></colgroup>' +
                '<thead><tr><th style="' + th + '">Campo</th><th style="' + th + '">SiDLY</th><th style="' + th + '">CRM</th><th style="' + th + '">Cosa fare</th></tr></thead><tbody>';
            var gruppo = null;
            righe.forEach(function (x) {
                if (x.gruppo !== gruppo) {
                    gruppo = x.gruppo;
                    h += '<tr data-gruppo="1"><td colspan="4" style="padding:5px 8px;background:#e5e7eb;font-weight:700;font-size:12px;letter-spacing:.03em">' + escapeHtml(gruppo) + '</td></tr>';
                }
                var st = SIDLY_STATI[x.stato] || SIDLY_STATI.non_verificato;
                var td = 'padding:5px 8px;border-top:1px solid #f1f5f9;vertical-align:top;white-space:pre-line;word-break:break-word;';
                var ultima = '<span style="color:' + st.c + ';font-weight:600;font-size:12px">' + st.t + '</span>';
                if (x.verso && x.verso.length) ultima = '<div style="color:' + st.c + ';font-weight:600;font-size:12px;margin-bottom:3px">' + st.t + '</div>' + sidlySelect(x);
                else if (x.nota) ultima += '<div style="color:#6b7280;font-size:11px;margin-top:2px;font-weight:400">non modificabile da qui: ' + escapeHtml(x.nota) + '</div>';
                h += '<tr' + ((x.assenteSidly || x.assenteCrm) ? ' data-assente="1"' : '') + ' style="' + (st.bg ? 'background:' + st.bg : '') + '">' +
                    '<td style="' + td + 'font-weight:600">' + escapeHtml(x.campo) + '</td>' +
                    '<td style="' + td + '">' + sidlyCell(x.sidly, x.assenteSidly, 'campo non presente su SiDLY') + '</td>' +
                    '<td style="' + td + '">' + sidlyCell(x.crm, x.assenteCrm, 'campo non presente nel CRM') + '</td>' +
                    '<td style="' + td + '">' + ultima + '</td></tr>';
            });
            return h + '</tbody></table></div>';
        }
        // Interruttore: nasconde le righe con campo presente in un solo ambiente (e i gruppi rimasti vuoti)
        window.sidlyFiltra = function (attivo) {
            if (typeof attivo === 'boolean') window.__sidlySoloComuni = attivo;
            var nascondi = !!window.__sidlySoloComuni;
            var righe = document.querySelectorAll('#sidlyPanel tr[data-assente]');
            for (var i = 0; i < righe.length; i++) righe[i].style.display = nascondi ? 'none' : '';
            var gruppi = document.querySelectorAll('#sidlyPanel tr[data-gruppo]');
            for (var g = 0; g < gruppi.length; g++) {
                var visibile = false, n = gruppi[g].nextElementSibling;
                while (n && !n.hasAttribute('data-gruppo')) {
                    if (n.style.display !== 'none') visibile = true;
                    n = n.nextElementSibling;
                }
                gruppi[g].style.display = visibile ? '' : 'none';
            }
            var c = document.getElementById('sidlySoloComuni');
            if (c) c.checked = nascondi;
        };
        function sidlyConta(righe, stato) {
            return (righe || []).filter(function (x) { return x.stato === stato; }).length;
        }
        // Scelte fatte nella tabella (solo righe con una direzione scelta)
        function sidlyScelte() {
            var out = [];
            document.querySelectorAll('#sidlyPanel select[data-chiave]').forEach(function (el) {
                if (el.value) out.push({ chiave: el.getAttribute('data-chiave'), verso: el.value, sidly: el.getAttribute('data-sidly') || '', crm: el.getAttribute('data-crm') || '' });
            });
            return out;
        }
        window.sidlyAggiorna = function () {
            var n = sidlyScelte().length;
            var b = document.getElementById('sidlyVerifica');
            if (b) { b.disabled = n === 0; b.style.opacity = n === 0 ? '.5' : '1'; b.textContent = n === 0 ? 'Scegli almeno una riga' : 'Mostra le ' + n + ' modifiche scelte'; }
        };

        function sidlyModifiche(titolo, voci) {
            if (!voci.length) return '';
            var h = '<div style="margin-top:12px"><div style="font-weight:700;margin-bottom:4px">' + titolo + '</div>' +
                '<table style="width:100%;border-collapse:collapse;font-size:13px;table-layout:fixed"><colgroup><col style="width:24%"><col style="width:38%"><col style="width:38%"></colgroup>' +
                '<thead><tr><th style="text-align:left;padding:4px 8px;background:#f3f4f6">Campo</th><th style="text-align:left;padding:4px 8px;background:#f3f4f6">Prima</th><th style="text-align:left;padding:4px 8px;background:#f3f4f6">Dopo</th></tr></thead><tbody>';
            voci.forEach(function (v) {
                var td = 'padding:4px 8px;border-top:1px solid #f1f5f9;vertical-align:top;white-space:pre-line;word-break:break-word;';
                h += '<tr><td style="' + td + 'font-weight:600">' + escapeHtml(v.campo) + '</td><td style="' + td + '">' + sidlyCell(v.prima, false, '') + '</td><td style="' + td + 'color:#b45309;font-weight:600">' + sidlyCell(v.dopo, false, '') + '</td></tr>';
            });
            return h + '</tbody></table></div>';
        }

        function renderSidlyResult(r) {
            var colors = { creato: '#15803d', aggiornato: '#15803d', invariato: '#1d4ed8', errore: '#b91c1c', anteprima: '#92400e' };
            var anteprima = r.esito === 'anteprima';
            var chi = r.assistito ? ' per ' + escapeHtml(r.assistito) : '';
            var titoli = {
                creato: 'Assistito creato su SiDLY', aggiornato: 'Modifiche scritte', invariato: 'Nessuna modifica scritta',
                errore: 'Operazione non riuscita'
            };
            var scelte = r.scelte_in_anteprima;
            var titolo = anteprima ? (scelte ? 'Controlla le modifiche scelte' + chi : 'SiDLY a confronto con il CRM' + chi) : escapeHtml(titoli[r.esito] || String(r.esito));
            var haTabella = anteprima && !scelte && (r.confronto || []).length > 0;
            var h3 = '<h3 style="font-weight:700;font-size:17px;margin:0 0 4px;color:' + (colors[r.esito] || '#111') + '">' + titolo + '</h3>';
            var filtro = '<label style="display:flex;align-items:center;gap:6px;font-size:12px;color:#374151;cursor:pointer;white-space:nowrap;border:1px solid #d1d5db;border-radius:6px;padding:4px 8px;background:#f9fafb" title="Nasconde le righe con un campo che esiste solo su SiDLY oppure solo nel CRM">' +
                '<input type="checkbox" id="sidlySoloComuni" onchange="window.sidlyFiltra(this.checked)"' + (window.__sidlySoloComuni ? ' checked' : '') + '> Solo campi presenti in entrambi</label>';
            var h = haTabella ? '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px">' + h3 + filtro + '</div>' : h3;
            if (anteprima) h += '<div style="color:#92400e;font-size:13px;margin-bottom:2px">Anteprima: non è stato scritto nulla.</div>';
            if (r.errore) h += '<div style="margin:8px 0;padding:10px 12px;background:#fee2e2;border:1px solid #fca5a5;border-radius:8px;color:#991b1b;font-weight:600">&#10007; ' + escapeHtml(r.errore) + '</div>';
            if (!anteprima && !r.errore && (r.esito === 'aggiornato' || r.esito === 'creato' || r.esito === 'invariato')) {
                var nS = (r.campi_inviati || []).length, nC = (r.crm_scritture || []).length;
                var msg = r.esito === 'creato' ? 'Fatto: assistito creato su SiDLY (con referenti e patologie del CRM).'
                    : r.esito === 'aggiornato' ? 'Fatto: ' + (nS + nC) + ' modifiche scritte (' + nS + ' su SiDLY, ' + nC + ' nel CRM).'
                    : 'Non è stato scritto nulla: non avevi scelto nessuna modifica.';
                var ok = r.esito !== 'invariato';
                h += '<div style="margin:8px 0;padding:10px 12px;background:' + (ok ? '#dcfce7' : '#f3f4f6') + ';border:1px solid ' + (ok ? '#86efac' : '#d1d5db') + ';border-radius:8px;color:' + (ok ? '#166534' : '#374151') + ';font-weight:600">' + (ok ? '&#10003; ' : '') + msg + '</div>';
            }

            var righe = r.confronto || [];
            var daSidly = (r.campi_inviati || []).map(function (c) { return { campo: c.etichetta || c.campo, prima: c.mostra_prima, dopo: c.mostra_dopo }; });
            var nelCrm = r.crm_scritture || [];
            if (anteprima && !scelte && righe.length) {
                var scegli = righe.filter(function (x) { return x.verso && x.verso.length; }).length;
                h += '<p style="margin:6px 0 0;font-size:14px">' +
                    (r.previsto === 'creato' ? 'L’assistito non esiste ancora su SiDLY: verrebbe creato. ' : '') +
                    '<b style="color:#1d4ed8">' + sidlyConta(righe, 'diverso') + '</b> diversi &middot; <b style="color:#7c3aed">' + sidlyConta(righe, 'solo_crm') + '</b> solo nel CRM (campo vuoto su SiDLY) &middot; ' +
                    '<b style="color:#6b7280">' + sidlyConta(righe, 'solo_sidly') + '</b> solo su SiDLY &middot; <b>' + scegli + '</b> righe su cui puoi scegliere</p>' +
                    '<p style="margin:4px 0 0;font-size:13px;color:#374151">In ogni riga scegli quale valore è quello giusto. Di default non cambia niente.</p>';
                h += sidlyConfronto(righe);
            }
            var tSidly = anteprima ? 'Verrà scritto su SiDLY' : r.errore ? 'Non scritto su SiDLY (operazione fallita)' : 'Scritto su SiDLY';
            var tCrm = anteprima ? 'Verrà scritto nel CRM' : r.errore ? 'Non scritto nel CRM (operazione fallita)' : 'Scritto nel CRM';
            if (r.errore && (daSidly.length || nelCrm.length)) h += '<div style=\"margin:6px 0;font-size:13px;color:#991b1b\">Le modifiche qui sotto erano state scelte ma <b>NON sono state applicate</b>. Puoi riprovare o chiudere: i dati non sono cambiati.</div>';
            if (daSidly.length) h += sidlyModifiche(tSidly, daSidly);
            if (nelCrm.length) h += sidlyModifiche(tCrm, nelCrm);

            // Avvisi utili all’operatore; le note tecniche stanno nei dettagli.
            var tecnici = [], utili = [];
            (r.warning || []).forEach(function (w) { (/Parametri operativi/.test(w) ? tecnici : utili).push(w); });
            h += sidlyList('Da sapere', utili.map(function (w) { return escapeHtml(w); }));

            h += '<details style="margin-top:14px"><summary style="cursor:pointer;color:#6b7280;font-size:12px">Dettagli tecnici</summary><div style="font-size:12px;color:#444">';
            if (r.sidly_user_id) h += '<div style="margin-top:6px">ID SiDLY: ' + escapeHtml(String(r.sidly_user_id)) + '</div>';
            h += sidlyList('Chiamate', (r.azioni || []).map(function (a) {
                var x = escapeHtml(a.azione) + ' &rarr; <b>' + escapeHtml(String(a.risultato)) + '</b>';
                if (a.richiesta) {
                    x += '<details style="margin:4px 0 6px"><summary style="cursor:pointer;color:#6b7280">richiesta inviata e risposta di SiDLY</summary>' +
                        '<div style="font-weight:600;margin-top:4px">Inviato</div><pre style="white-space:pre-wrap;word-break:break-all;background:#f3f4f6;padding:6px;border-radius:4px;max-height:160px;overflow:auto;margin:2px 0">' + escapeHtml(a.richiesta) + '</pre>' +
                        '<div style="font-weight:600">Risposta</div><pre style="white-space:pre-wrap;word-break:break-all;background:#f3f4f6;padding:6px;border-radius:4px;margin:2px 0">' + escapeHtml(a.risposta || '') + '</pre></details>';
                }
                return x;
            }));
            h += sidlyList('Note tecniche', tecnici.map(function (w) { return escapeHtml(w); }));
            h += '</div></details>';
            return h;
        }

        // Flusso: 1) tabella SiDLY | CRM (nessuna scrittura) 2) scegli la direzione per riga e guarda "prima/dopo" (ancora nessuna scrittura)
        //         3) solo dopo "Conferma e scrivi" si scrive, e solo le righe scelte.
        window.sidlyConfirm = function () {
            var p = window.__sidlyPending;
            if (p) syncSidly(p.id, Object.assign({}, p.opts, { scrivi: true }));
        };
        window.sidlyVerifica = function () {
            var p = window.__sidlyBase;
            var sc = sidlyScelte();
            if (p && sc.length) syncSidly(p.id, Object.assign({}, p.opts, { scelte: sc }));
        };
        window.sidlyIndietro = function () {
            var p = window.__sidlyBase;
            if (p) syncSidly(p.id, p.opts);
        };
        // Elenco cliccabile di richieste (lead): niente ID da conoscere.
        function sidlyLeadRisultati(id, lista, titolo) {
            var h = '<div style="margin-top:8px;font-size:12px;color:#6b7280">' + escapeHtml(titolo || '') + '</div>';
            (lista || []).forEach(function (x, i) {
                var extra = [x.telefono, x.citta, x.data].filter(Boolean).map(escapeHtml).join(' &middot; ');
                var badge = '';
                if (x.collegata_a && x.collegata_a.length) badge += ' <span style="background:#fee2e2;color:#991b1b;border-radius:4px;padding:1px 5px;font-size:11px">gi&agrave; collegata a ' + escapeHtml(x.collegata_a.join(', ')) + '</span>';
                if (x.ha_scheda) badge += ' <span style="background:#e5e7eb;color:#374151;border-radius:4px;padding:1px 5px;font-size:11px">ha gi&agrave; una scheda</span>';
                h += '<div style="display:flex;justify-content:space-between;gap:8px;align-items:center;margin-top:6px;padding:6px 8px;background:#fff;border:1px solid #fde68a;border-radius:6px"><span><b>' + escapeHtml(x.assistito || 'assistito non indicato') + '</b>' + (x.richiedente ? ' &middot; richiedente ' + escapeHtml(x.richiedente) : '') + (x.email ? ' &middot; ' + escapeHtml(x.email) : '') + (extra ? '<br><span style="color:#6b7280">' + extra + '</span>' : '') + badge + '</span>' +
                    '<button onclick="window.sidlySchedaScegli(' + id + ',' + i + ')" style="' + SIDLY_BTN + '#d97706;white-space:nowrap">Usa questa (anteprima)</button></div>';
            });
            return h;
        }
        window.sidlyCercaLead = async function (id) {
            var box = document.getElementById('sidlyLeadRes');
            var q = String((document.getElementById('sidlyLeadQ') || {}).value || '').trim();
            if (!box) return;
            var mio = (window.__sidlyCercaSeq = (window.__sidlyCercaSeq || 0) + 1);
            box.innerHTML = '<div style="margin-top:8px;color:#6b7280"><i class="fas fa-spinner fa-spin"></i> Ricerca&hellip;</div>';
            try {
                var res = await fetch('/api/sidly/cerca-lead?q=' + encodeURIComponent(q), { credentials: 'include' });
                var r = await res.json();
                if (mio !== window.__sidlyCercaSeq) return;
                if (r.esito !== 'ok') { box.innerHTML = '<div style="margin-top:8px;color:#991b1b">' + escapeHtml(r.errore || 'Ricerca non riuscita') + '</div>'; return; }
                window.__sidlyCand = r.risultati || [];
                box.innerHTML = sidlyLeadRisultati(id, window.__sidlyCand, window.__sidlyCand.length ? (q ? 'Richieste trovate (le pi\u00f9 recenti prima):' : 'Richieste pi\u00f9 recenti:') : 'Nessuna richiesta trovata: prova con meno parole (solo il cognome) o con un\\'altra scrittura.');
            } catch (e) { if (mio === window.__sidlyCercaSeq) box.innerHTML = '<div style="margin-top:8px;color:#991b1b">Ricerca non riuscita: ' + escapeHtml(String(e && e.message || e)) + '</div>'; }
        };
        window.sidlyCercaLeadDebounce = function (id) {
            clearTimeout(window.__sidlyCercaT);
            window.__sidlyCercaT = setTimeout(function () { window.sidlyCercaLead(id); }, 350);
        };
        // Scheda di configurazione mancante: avviso + pulsante (anteprima -> conferma -> si riapre il confronto).
        function sidlySchedaBox(r, id) {
            var m = r.scheda_mancante;
            if (!m) return '';
            if (!m.possibile) {
                var box = '<div style="margin:8px 0;padding:10px 12px;background:#fef3c7;border:1px solid #fcd34d;border-radius:8px;color:#92400e;font-size:13px"><b>Manca la scheda di configurazione.</b> Non posso crearla in automatico: ' + escapeHtml(m.motivo || 'dati insufficienti') + '</div>';
                if (m.scegli) {
                    window.__sidlyCand = m.candidati || [];
                    var cb = '<div style="margin:0 0 8px;padding:10px 12px;background:#fffbeb;border:1px solid #fcd34d;border-radius:8px;font-size:13px;color:#78350f"><b>Trova la richiesta (lead) da collegare a questo assistito</b>' +
                        '<div style="margin-top:6px;display:flex;gap:6px;align-items:center"><input id="sidlyLeadQ" value="' + escapeHtml(m.ricerca || '') + '" placeholder="Nome, cognome, e-mail, telefono o citt&agrave;" oninput="window.sidlyCercaLeadDebounce(' + id + ')" onkeydown="if(event.key===\\'Enter\\'){window.sidlyCercaLead(' + id + ')}" style="border:1px solid #9ca3af;border-radius:4px;padding:4px 6px;flex:1;min-width:180px">' +
                        '<button onclick="window.sidlyCercaLead(' + id + ')" style="' + SIDLY_BTN + '#d97706">Cerca</button></div>' +
                        '<div style="font-size:12px;margin-top:3px;color:#92400e">Scrivi anche solo una parte (es. &laquo;cacace&raquo; oppure &laquo;giulia cacace&raquo; o un pezzo del telefono). Con la casella vuota vedi le richieste pi&ugrave; recenti.</div>' +
                        '<div id="sidlyLeadRes">' + sidlyLeadRisultati(id, window.__sidlyCand, m.candidati && m.candidati.length ? 'Richieste simili trovate in automatico:' : 'Nessuna richiesta simile in automatico: prova a cercare con un\\'altra parola.') + '</div>' +
                        '<details style="margin-top:8px"><summary style="cursor:pointer;font-size:12px">Conosco gi&agrave; l&rsquo;ID della richiesta</summary><div style="margin-top:4px"><input id="sidlyLeadId" style="border:1px solid #9ca3af;border-radius:4px;padding:3px;width:220px"> <button onclick="window.sidlySchedaScegli(' + id + ',-1)" style="' + SIDLY_BTN + '#d97706">Usa questo ID (anteprima)</button></div></details>' +
                        '<div style="margin-top:6px;font-size:12px">Si vede prima cosa verr&agrave; scritto: nulla viene salvato finch&eacute; non confermi.</div></div>';
                    box += cb;
                }
                return box;
            }
            return '<div style="margin:8px 0;padding:10px 12px;background:#fef3c7;border:1px solid #fcd34d;border-radius:8px;color:#92400e;font-size:13px;display:flex;justify-content:space-between;align-items:center;gap:10px">' +
                '<span><b>Manca la scheda di configurazione.</b> Senza scheda alcuni campi (contatti, whitelist, SOS) non sono modificabili da qui. Si può creare dai dati della richiesta collegata' + (m.collegamento ? ' (' + escapeHtml(m.collegamento) + ')' : '') + '.</span>' +
                '<button onclick="window.sidlyCreaScheda(' + id + ', false)" style="' + SIDLY_BTN + '#d97706">Crea scheda di configurazione (anteprima)</button></div>';
        }
        window.sidlySchedaScegli = function (id, i) {
            var lead = '';
            if (i >= 0) { var c = (window.__sidlyCand || [])[i]; lead = c ? String(c.id) : ''; }
            else { lead = String((document.getElementById('sidlyLeadId') || {}).value || '').trim(); }
            if (!lead) { alert('Scegli una richiesta o scrivi il suo ID.'); return; }
            window.__sidlySchedaLead = lead;
            window.sidlyCreaScheda(id, false);
        };
        window.sidlyCreaScheda = async function (id, conferma) {
            sidlyPanel('<p style="margin:0"><i class="fas fa-spinner fa-spin"></i> ' + (conferma ? 'Creazione della scheda' : 'Preparazione anteprima (nulla viene scritto)') + '&hellip;</p>');
            try {
                var payload = { assistito_id: id };
                if (window.__sidlySchedaLead) payload.lead_id = window.__sidlySchedaLead;
                if (conferma) payload.conferma_scrittura = true; else payload.dry_run = true;
                var res = await fetch('/api/sidly/crea-scheda', { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'include', body: JSON.stringify(payload) });
                var r = await res.json();
                var h;
                if (r.esito === 'errore') {
                    h = '<h3 style="font-weight:700;font-size:16px;margin:0 0 6px;color:#b91c1c">Scheda non creata</h3><div style="margin:8px 0;padding:10px 12px;background:#fee2e2;border:1px solid #fca5a5;border-radius:8px;color:#991b1b;font-weight:600">&#10007; ' + escapeHtml(r.errore || 'errore') + '</div>' +
                        '<div style="' + SIDLY_BARRA + '"><button onclick="window.syncSidly(' + id + ')" style="' + SIDLY_BTN + '#6b7280">Torna al confronto</button></div>';
                } else {
                    var creata = r.esito === 'creata';
                    h = '<h3 style="font-weight:700;font-size:16px;margin:0 0 6px;color:' + (creata ? '#15803d' : '#92400e') + '">' + (creata ? 'Scheda di configurazione creata' : 'Anteprima: crea la scheda di configurazione') + '</h3>';
                    if (!creata) h += '<div style="color:#92400e;font-size:13px;margin-bottom:6px">Anteprima: non è stato scritto nulla.</div>';
                    h += sidlyList(creata ? 'Scritto nel CRM' : 'Verrà scritto nel CRM', (r.scritture || []).map(function (x) { return '<b>' + escapeHtml(x.tabella) + '</b> &middot; ' + escapeHtml(x.operazione) + ': ' + escapeHtml(x.dettaglio); }));
                    h += sidlyList('Dati copiati dalla richiesta', (r.valori || []).map(function (x) { return escapeHtml(x.campo) + ': <b>' + escapeHtml(x.valore || '—') + '</b>'; }));
                    h += sidlyList('Da sapere', (r.avvisi || []).map(function (w) { return escapeHtml(w); }));
                    if (creata) {
                        h += '<div style="margin:8px 0;padding:10px 12px;background:#dcfce7;border:1px solid #86efac;border-radius:8px;color:#166534;font-weight:600">&#10003; Scheda creata. Riapri il confronto per completare i campi.</div>' +
                            '<div style="' + SIDLY_BARRA + '"><button onclick="window.syncSidly(' + id + ')" style="' + SIDLY_BTN + '#2563eb">Riapri il confronto</button></div>';
                    } else {
                        h += '<div style="' + SIDLY_BARRA + '"><button onclick="window.sidlyCreaScheda(' + id + ', true)" style="' + SIDLY_BTN + '#15803d">Conferma e crea la scheda</button> <button onclick="window.syncSidly(' + id + ')" style="' + SIDLY_BTN + '#6b7280">Annulla</button></div>';
                    }
                }
                sidlyPanel(h);
            } catch (e) {
                sidlyPanel('<h3 style="font-weight:700;color:#b91c1c;margin:0 0 6px">Errore di comunicazione</h3><p style="margin:0">' + escapeHtml(e.message) + '</p>');
            }
        };
        async function syncSidly(id, opts) {
            opts = opts || {};
            window.__sidlyLastId = id;
            window.__sidlySchedaLead = null;
            var btn = document.getElementById('sidlyBtn_' + id);
            var oldHtml = btn ? btn.innerHTML : '';
            if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>'; }
            sidlyPanel('<p style="margin:0"><i class="fas fa-spinner fa-spin"></i> ' + (opts.scrivi ? 'Scrittura in corso' : 'Lettura e confronto (nulla viene scritto)') + '&hellip;</p>');
            try {
                var payload = { assistito_id: id };
                if (opts.associa) payload.associa_user_id = opts.associa;
                if (opts.confermaCrea) payload.conferma_crea = true;
                if (opts.scelte && opts.scelte.length) payload.scelte = opts.scelte;
                if (opts.scrivi) payload.conferma_scrittura = true; else payload.dry_run = true;
                var res = await fetch('/api/sidly/sync-assistito', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                    body: JSON.stringify(payload)
                });
                var r = await res.json();
                if (r.esito === 'conferma_richiesta') {
                    var cands = r.candidati || [];
                    var h = '<h3 style="font-weight:700;font-size:16px;margin:0 0 6px;color:#92400e">Serve la tua scelta</h3><p style="margin:0 0 8px">' + escapeHtml(r.motivo_conferma || '') + '</p>';
                    var imeiCrm = String(r.imei_crm || '').replace(/[^0-9]/g, '');
                    cands.forEach(function (c) {
                        var imeiS = String(c.imei || '').replace(/[^0-9]/g, '');
                        var nota = !imeiS ? '<span style="color:#6b7280">IMEI su SiDLY non disponibile: lo vedrai nel confronto.</span>'
                            : (imeiCrm && imeiS === imeiCrm) ? '<span style="color:#15803d">IMEI uguale a quello del CRM.</span>'
                            : '<span style="color:#b45309;font-weight:600">IMEI diverso: dispositivo sostituito? Associando, nel confronto potrai salvare nel CRM l’IMEI di SiDLY.</span>';
                        h += '<div style="border:1px solid #ddd;border-radius:8px;padding:8px;margin-bottom:6px;display:flex;justify-content:space-between;align-items:center;gap:10px">' +
                            '<span><b>' + escapeHtml(c.first_name + ' ' + c.last_name) + '</b> &middot; ID SiDLY ' + escapeHtml(String(c.user_id)) +
                            '<br><span style="font-size:13px">IMEI su SiDLY (giusto): <b>' + escapeHtml(imeiS || '—') + '</b> &middot; IMEI nel CRM: <b>' + escapeHtml(imeiCrm || '—') + '</b></span>' +
                            '<br><span style="font-size:12px">' + nota + '</span></span>' +
                            '<button onclick="window.syncSidly(' + id + ', {associa: \\'' + String(c.user_id).replace(/[^0-9]/g, '') + '\\'})" style="' + SIDLY_BTN + '#0d9488">Associa questo (mostra il confronto)</button></div>';
                    });
                    if (!r.solo_associa) h += '<div style="margin-top:8px"><button onclick="window.syncSidly(' + id + ', {confermaCrea: true})" style="' + SIDLY_BTN + '#2563eb">Crea un nuovo assistito (mostra anteprima)</button></div>';
                    else h += '<div style="margin-top:8px;font-size:12px;color:#6b7280">La creazione di un nuovo assistito è disattivata: l’IMEI esiste su SiDLY ma il nostro account non vi accede.</div>';
                    sidlyPanel(h);
                } else {
                    var anteprima = r.esito === 'anteprima';
                    var base = { associa: opts.associa, confermaCrea: opts.confermaCrea };
                    r.scelte_in_anteprima = !!(opts.scelte && opts.scelte.length);
                    var out = (anteprima && !r.scelte_in_anteprima ? sidlySchedaBox(r, id) : '') + renderSidlyResult(r);
                    var daScrivere = anteprima && ((r.campi_inviati || []).length || (r.crm_scritture || []).length);
                    window.__sidlyPending = null;
                    if (anteprima && !r.scelte_in_anteprima) {
                        window.__sidlyBase = { id: id, opts: base };
                        var scegliBtn = (r.confronto || []).some(function (x) { return x.verso && x.verso.length; });
                        if (r.previsto === 'creato') {
                            window.__sidlyPending = { id: id, opts: base };
                            out += '<div style="' + SIDLY_BARRA + '"><button onclick="window.sidlyConfirm()" style="' + SIDLY_BTN + '#0d9488">Conferma e crea su SiDLY</button></div>';
                        } else if (scegliBtn) {
                            out += '<div style="' + SIDLY_BARRA + '"><button id="sidlyVerifica" disabled onclick="window.sidlyVerifica()" style="' + SIDLY_BTN + '#0d9488;opacity:.5">Scegli almeno una riga</button> <span style="color:#666;font-size:12px">Passo 1 di 2: dopo aver scelto, clicca qui per vedere «prima / dopo». Non scrive ancora.</span></div>';
                        }
                    } else if (!anteprima && (r.esito === 'aggiornato' || r.esito === 'creato')) {
                        window.__sidlyPending = null;
                        out += '<div style="' + SIDLY_BARRA + '"><button onclick="window.syncSidly(' + id + ')" style="' + SIDLY_BTN + '#2563eb">Rileggi il confronto (controllo)</button> <span style="color:#666;font-size:12px">rilegge SiDLY e il CRM: le righe scritte devono risultare «uguale»</span></div>';
                    } else if (daScrivere) {
                        window.__sidlyPending = { id: id, opts: Object.assign({}, base, { scelte: opts.scelte }) };
                        out += '<div style="' + SIDLY_BARRA + '"><button onclick="window.sidlyConfirm()" style="' + SIDLY_BTN + '#15803d">Conferma e scrivi</button> <button onclick="window.sidlyIndietro()" style="' + SIDLY_BTN + '#6b7280">Indietro: cambia le scelte</button> <span style="color:#b45309;font-size:12px;font-weight:600">Passo 2 di 2: scrive davvero, solo le righe elencate sopra.</span></div>';
                    }
                    sidlyPanel(out);
                    window.sidlyFiltra();
                }
            } catch (e) {
                sidlyPanel('<h3 style="font-weight:700;color:#b91c1c;margin:0 0 6px">Errore di comunicazione</h3><p style="margin:0">' + escapeHtml(e.message) + '</p>');
            } finally {
                if (btn) { btn.disabled = false; btn.innerHTML = oldHtml; }
            }
        }
        window.syncSidly = syncSidly;

        // ========== Telemetria SiDLY: stato, storico (letto da SiDLY), medie ==========
        function telFmt(x, d) { return (x === null || x === undefined) ? '&mdash;' : Number(x).toFixed(d).replace('.', ','); }
        async function telApi(method, url, body) {
            var init = { method: method, credentials: 'include', headers: {} };
            if (body) { init.headers['Content-Type'] = 'application/json'; init.body = JSON.stringify(body); }
            var res = await fetch(url, init);
            var j = null;
            try { j = await res.json(); } catch (e) { j = { esito: 'errore', errore: 'Risposta non valida (HTTP ' + res.status + ')' }; }
            j.__http = res.status;
            return j;
        }
        var TEL_TH = 'text-align:left;padding:4px 6px;border-bottom:2px solid #e5e7eb;font-size:12px;color:#4b5563;white-space:nowrap';
        var TEL_TD = 'padding:4px 6px;border-bottom:1px solid #f3f4f6;font-size:12px';
        function telBox(titolo, corpo, colore) {
            return '<div style="border:1px solid #e5e7eb;border-radius:8px;padding:10px;margin-bottom:10px"><div style="font-weight:700;margin-bottom:6px;color:' + (colore || '#111827') + '">' + titolo + '</div>' + corpo + '</div>';
        }
        // ── Indice di stress (stima del CRM dall'HRV: le API SiDLY non lo espongono) ──
        function telStressBarre(r) {
            var W = 720, H = 220, L = 34, R = 8, T = 10, B = 26, pw = W - L - R, ph = H - T - B;
            var n = r.finestra_giorni, fine = Date.parse(r.oggi + 'T00:00:00Z');
            var col = {}; (r.fasce || []).forEach(function (f) { col[f.nome] = f.colore_barra; });
            var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;max-width:760px;height:auto;display:block" role="img" aria-label="Indice di stress, ultimi ' + n + ' giorni">';
            [0, 25, 50, 75, 100].forEach(function (v) { var y = T + ph - ph * v / 100; svg += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y + '" y2="' + y + '" stroke="#e5e7eb"/><text x="' + (L - 4) + '" y="' + (y + 3) + '" font-size="10" fill="#6b7280" text-anchor="end">' + v + '</text>'; });
            var bw = Math.max(1, pw / n - (n > 120 ? 0 : 1));
            var mesi = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'], ultimoMese = -1;
            for (var i = 0; i < n; i++) {
                var d = new Date(fine - (n - 1 - i) * 86400000), x = L + pw * i / n;
                if (d.getUTCDate() === 1 || i === 0) { var mm = d.getUTCMonth(); if (mm !== ultimoMese) { ultimoMese = mm; svg += '<text x="' + x + '" y="' + (H - 8) + '" font-size="10" fill="#6b7280">' + mesi[mm] + (mm === 0 ? ' ' + d.getUTCFullYear() : '') + '</text>'; } }
            }
            (r.serie || []).forEach(function (p) {
                var i = Math.round((Date.parse(p.giorno + 'T00:00:00Z') - (fine - (n - 1) * 86400000)) / 86400000);
                if (i < 0 || i >= n || p.indice === null) return;
                var h = ph * p.indice / 100, x = L + pw * i / n;
                svg += '<rect x="' + x.toFixed(2) + '" y="' + (T + ph - Math.max(h, 1)).toFixed(2) + '" width="' + bw.toFixed(2) + '" height="' + Math.max(h, 1).toFixed(2) + '" fill="' + (col[p.fascia] || '#9ca3af') + '"><title>' + p.giorno + ': ' + p.indice + ' (' + p.fascia + ')' + (r.vista === 'platea' ? ', ' + p.n_assistiti + ' assistiti' : '') + '</title></rect>';
            });
            return svg + '</svg>';
        }
        window.sidlyStress = async function (sel) {
            window.__telStressSel = sel || 'platea';
            var base = (document.getElementById('telStressBase') || {}).value || window.__telStressBase || 'full';
            window.__telStressBase = base;
            var el = document.getElementById('telStressBody'); if (!el) return;
            el.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Calcolo dell&rsquo;indice&hellip;';
            try {
                var r = await telApi('GET', '/api/analisi/stress?imei=' + encodeURIComponent(window.__telStressSel) + '&window=90&baseline=' + base);
                el = document.getElementById('telStressBody'); if (!el) return;
                if (r.esito !== 'ok') { el.innerHTML = '<span style="color:#b91c1c">' + escapeHtml(r.errore || 'Errore') + '</span>'; return; }
                var fasce = r.fasce || [], colCard = {}; fasce.forEach(function (f) { colCard[f.nome] = f.colore_card; });
                var t = r.testi || {};
                var badge = r.vista === 'platea' ? 'Telemetria &middot; Media platea' : 'Telemetria &middot; ' + escapeHtml(r.dispositivo || 'dispositivo non registrato');
                var h = '<div style="font-size:12px;color:#374151;margin-bottom:6px">' + escapeHtml(t.descrizione || '') + '</div>';
                h += '<div style="display:inline-block;background:#e0f2fe;color:#075985;border-radius:999px;padding:2px 10px;font-size:12px;font-weight:600;margin-bottom:8px">' + badge + '</div>';
                if (r.indice_attuale === null || r.indice_attuale === undefined) {
                    h += '<div style="color:#92400e;font-size:13px;margin:6px 0">Indice non disponibile: ' + escapeHtml(r.motivo || 'nessun dato HRV affidabile recente') + '.' + (r.vista === 'platea' && r.assistiti_esclusi ? ' Assistiti esclusi: ' + r.assistiti_esclusi + '.' : '') + '</div>';
                } else {
                    var c1 = colCard[r.fascia] || '#374151', cp = colCard[r.fascia_picco] || '#374151';
                    var card = function (tit, val, sub, colore) { return '<div style="flex:1;min-width:150px;border:1px solid #e5e7eb;border-radius:8px;padding:8px 10px"><div style="font-size:11px;color:#6b7280">' + tit + '</div><div style="font-size:24px;font-weight:700;color:' + (colore || '#111827') + '">' + val + '</div><div style="font-size:12px;color:#6b7280">' + sub + '</div></div>'; };
                    var fMed = null; fasce.forEach(function (f) { if (r.indice_medio_30gg >= f.da && r.indice_medio_30gg <= f.a) fMed = f.nome; });
                    h += '<div style="display:flex;flex-wrap:wrap;gap:8px;margin:6px 0">' +
                        card('Indice attuale', r.indice_attuale, '<b style="color:' + c1 + '">' + escapeHtml(r.fascia) + '</b> &middot; al ' + escapeHtml(r.giorno_attuale), c1) +
                        card('RMSSD 3gg', telFmt(r.rmssd_3gg, 1) + ' <span style="font-size:13px;font-weight:400">ms</span>', 'baseline ' + telFmt(r.baseline, 1) + ' ms') +
                        card('Indice medio 30gg', r.indice_medio_30gg === null ? '&mdash;' : r.indice_medio_30gg, fMed ? escapeHtml(fMed) : '&nbsp;', colCard[fMed]) +
                        card('Picco 90gg', r.picco_90gg === null ? '&mdash;' : r.picco_90gg, r.data_picco ? escapeHtml(r.fascia_picco) + ' &middot; ' + escapeHtml(r.data_picco) : '&nbsp;', cp) + '</div>';
                    h += '<div style="overflow-x:auto">' + telStressBarre(r) + '</div>';
                    if (r.vista === 'platea') {
                        var d = r.distribuzione_30gg || {};
                        h += '<div style="font-size:12px;color:#374151;margin-top:4px">Platea: ' + r.assistiti_inclusi + ' assistiti con almeno 7 giorni di HRV' + (r.assistiti_esclusi ? ' (' + r.assistiti_esclusi + ' esclusi: storico HRV insufficiente)' : '') + '. Indici individuali degli ultimi 30 giorni: ' + fasce.map(function (f) { return '<b style="color:' + f.colore_card + '">' + (d[f.nome] || 0) + '</b> ' + escapeHtml(f.nome); }).join(' &middot; ') + '.</div>';
                    }
                }
                h += '<div style="font-size:11px;color:#6b7280;margin-top:6px">' + escapeHtml(t.formula || '') + '</div>';
                h += '<div style="font-size:11px;color:#92400e;margin-top:4px">' + escapeHtml(t.limiti || '') + '</div>';
                el.innerHTML = h;
            } catch (e) { el = document.getElementById('telStressBody'); if (el) el.innerHTML = '<span style="color:#b91c1c">Errore di comunicazione: ' + escapeHtml(e.message) + '</span>'; }
        };
        window.sidlyTelemetria = async function (giorni, affMin) {
            // Periodo delle medie: 0 = TUTTO lo storico presente nel DB (predefinito); altrimenti ultimi N giorni.
            giorni = giorni === undefined || giorni === null ? (window.__telGiorni || 0) : (parseInt(giorni, 10) || 0);
            window.__telGiorni = giorni;
            affMin = affMin === undefined ? (window.__telAffMin || 0) : affMin;
            window.__telAffMin = affMin;
            sidlyPanel('<p style="margin:0"><i class="fas fa-spinner fa-spin"></i> Lettura dello stato (nessuna scrittura)&hellip;</p>');
            try {
                var st = await telApi('GET', '/api/sidly/telemetria/stato');
                if (st.esito !== 'ok') { sidlyPanel('<p style="color:#b91c1c;margin:0">' + escapeHtml(st.errore || 'Errore') + '</p>'); return; }
                // Un elemento per assistito (braccialetto attuale) e uno per ogni braccialetto PRECEDENTE: le misure restano comunque dell'assistito.
                window.__telAssistiti = [];
                (st.assistiti || []).forEach(function (a) {
                    window.__telAssistiti.push({ assistito_id: a.assistito_id, nome: a.nome || a.imei });
                    (a.imei_precedenti || []).forEach(function (im) { window.__telAssistiti.push({ assistito_id: a.assistito_id, imei: im, nome: (a.nome || a.imei) + ' (braccialetto precedente ...' + String(im).slice(-4) + ')' }); });
                });
                window.__telStato = st.assistiti || [];
                var rp = await telApi('GET', '/api/sidly/telemetria/report?giorni=' + giorni + '&affid_min=' + affMin);
                var h = '<h3 style="font-weight:700;font-size:17px;margin:0 0 10px">Telemetria SiDLY &middot; misure degli assistiti</h3>';
                h += telBox('Come funziona', '<div style="font-size:13px">I dati passano <b>sempre da SiDLY</b>: il CRM li <b>legge</b> con le API di SiDLY (storico misure e allarmi). Non riceve dati dai braccialetti e <b>non modifica nessuna impostazione dei dispositivi</b>. Uso solo statistico, non gestionale: assistiti e caregiver continuano a usare la piattaforma SiDLY.' +
                    (st.tabelle_presenti ? '' : '<br><span style="color:#92400e">Le tabelle delle misure non esistono ancora: si creano al primo caricamento dello storico confermato.</span>') + '</div>', '#0f766e');
                // Stato per assistito
                var t = '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse"><thead><tr>' + ['Assistito', 'Misurazioni nel DB', 'Misure dal', 'Misure al', 'Situazione', 'Storico completo', 'Errore'].map(function (x) { return '<th style="' + TEL_TH + '">' + x + '</th>'; }).join('') + '</tr></thead><tbody>';
                (st.assistiti || []).forEach(function (a) {
                    var sit = '', col = '#374151';
                    if (!a.misure_totali) { sit = 'Nessuna misura scaricata: nell&rsquo;anteprima compare il motivo (IMEI non trovato o accesso negato su SiDLY)'; col = '#b91c1c'; }
                    else {
                        var ult = Date.parse(String(a.misure_al || '').replace(' UTC', 'Z').replace(' ', 'T'));
                        var gg = isFinite(ult) ? Math.floor((Date.now() - ult) / 86400000) : null;
                        if (gg !== null && gg > 7) { sit = 'Nessun dato da ' + gg + ' giorni: braccialetto spento, non indossato o scollegato'; col = '#92400e'; }
                        else sit = 'Aggiornato';
                    }
                    t += '<tr><td style="' + TEL_TD + '">' + escapeHtml(a.nome || a.imei) + ((a.imei_precedenti || []).length ? '<br><span style="font-size:11px;color:#6b7280">+ ' + a.imei_precedenti.length + ' braccialetto/i precedente/i: misure sommate</span>' : '') + '</td>' +
                        '<td style="' + TEL_TD + ';text-align:right"><b>' + (a.misure_totali || 0) + '</b></td>' +
                        '<td style="' + TEL_TD + '">' + escapeHtml(a.misure_dal || '-') + '</td><td style="' + TEL_TD + '">' + escapeHtml(a.misure_al || '-') + '</td>' +
                        '<td style="' + TEL_TD + ';color:' + col + '">' + sit + '</td>' +
                        '<td style="' + TEL_TD + '">' + (a.righe_storico ? escapeHtml(a.storico_fino_a || '-') + ' (' + a.righe_storico + ' righe)' : '-') + '</td>' +
                        '<td style="' + TEL_TD + ';color:#b91c1c">' + escapeHtml(a.errore || '') + '</td></tr>';
                });
                t += '</tbody></table></div>';
                h += telBox('Stato per assistito', t);
                // Medie
                var c = (rp && rp.coorte) || null;
                var m = '';
                var opz = [[0, '0 &mdash; tutte le misure'], [1, '1 &mdash; solo affidabilit&agrave; 1, 2 e 3'], [2, '2 &mdash; solo affidabilit&agrave; 2 e 3'], [3, '3 &mdash; solo affidabilit&agrave; 3 (massima)']];
                var periodi = [[0, 'Tutto lo storico'], [365, 'Ultimi 365 giorni'], [90, 'Ultimi 90 giorni'], [30, 'Ultimi 30 giorni'], [7, 'Ultimi 7 giorni']];
                var periodoHtml = '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:13px;margin-bottom:6px"><b>Periodo delle medie</b> <select id="telGiorni" onchange="window.sidlyTelemetria(parseInt(this.value, 10), window.__telAffMin)" style="border:1px solid #9ca3af;border-radius:4px;padding:3px">' +
                    periodi.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === giorni ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>' +
                    '<span style="font-size:11px;color:#6b7280">Predefinito: tutti i dati storici presenti nel DB.</span></div>';
                var filtroHtml = periodoHtml + '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:13px;margin-bottom:6px"><b>Affidabilit&agrave; minima delle misure</b> <select id="telAffMin" onchange="window.sidlyTelemetria(window.__telGiorni, parseInt(this.value, 10))" style="border:1px solid #9ca3af;border-radius:4px;padding:3px">' +
                    opz.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === affMin ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>' +
                    '<span style="font-size:11px;color:#6b7280">0 = nessun filtro. Con 1, 2 o 3 le medie usano solo le misure con indice almeno pari alla soglia; una misura senza indice non viene contata. L&rsquo;indice di una misura &egrave; il pi&ugrave; basso fra quelli dichiarati da SiDLY (FC e SpO2). I passi non sono filtrati.</span></div>';
                if (affMin > 0 && rp && rp.esito === 'ok') {
                    var senzaTot = 0, perio = 0, incl = 0;
                    (rp.assistiti || []).forEach(function (a) { senzaTot += a.misure_senza_affid || 0; perio += a.misure_periodo || 0; incl += a.misure_incluse || 0; });
                    filtroHtml += '<div style="font-size:12px;margin-bottom:6px;color:' + (senzaTot ? '#92400e' : '#374151') + '">Filtro attivo (affidabilit&agrave; &ge; ' + affMin + '): usate ' + incl + ' misure su ' + perio + ' del periodo' + (senzaTot ? '; <b>' + senzaTot + '</b> non hanno ancora l&rsquo;indice (usa il riquadro 3 per aggiungerlo)' : '') + '.</div>';
                }
                if (rp && rp.esito === 'ok' && rp.assistiti && rp.assistiti.length) {
                    var cols = [['hr', 'FC', 0], ['spo2', 'SpO2', 1], ['sdnn', 'SDNN', 0], ['rmssd', 'RMSSD', 0], ['resp', 'FR', 1]];
                    m = filtroHtml + '<div style="font-size:12px;color:#6b7280;margin-bottom:6px">' + (giorni ? 'Ultimi ' + giorni + ' giorni' : 'Tutto lo storico presente nel DB (dalla prima all&rsquo;ultima misura di ogni assistito)') + '. FC bpm &middot; SpO2 % &middot; HRV (SDNN, RMSSD) ms &middot; FR atti/min &middot; passi per giorno. Misure di un assistito entro 2 minuti contano una volta.</div>' +
                        '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse"><thead><tr><th style="' + TEL_TH + '">Assistito</th>' + cols.map(function (x) { return '<th style="' + TEL_TH + '">' + x[1] + ' (media)</th>'; }).join('') + '<th style="' + TEL_TH + '">Passi/giorno</th><th style="' + TEL_TH + '">Giorni con dati</th><th style="' + TEL_TH + '">Misure usate</th><th style="' + TEL_TH + '">Periodo coperto</th></tr></thead><tbody>';
                    rp.assistiti.forEach(function (a) {
                        m += '<tr><td style="' + TEL_TD + '">' + escapeHtml(a.nome || a.imei) + '</td>' + cols.map(function (x) { var v = a.metriche[x[0]]; return '<td style="' + TEL_TD + '">' + telFmt(v.media, x[2]) + (v.n ? ' <span style="color:#9ca3af">(' + v.n + ')</span>' : '') + '</td>'; }).join('') +
                            '<td style="' + TEL_TD + '">' + telFmt(a.passi_medi_giorno, 0) + '</td><td style="' + TEL_TD + '">' + a.giorni_con_dati + '</td><td style="' + TEL_TD + '">' + (a.misure_incluse || 0) + ' di ' + (a.misure_periodo || 0) + '</td><td style="' + TEL_TD + ';font-size:11px;white-space:nowrap">' + (a.misure_dal ? escapeHtml(String(a.misure_dal).slice(0, 10)) + ' &rarr; ' + escapeHtml(String(a.misure_al || '').slice(0, 10)) : '&mdash;') + '</td></tr>';
                    });
                    m += '<tr style="background:#f0fdfa;font-weight:700"><td style="' + TEL_TD + '">Coorte (' + c.assistiti_con_dati + ' di ' + c.assistiti_totali + ')</td>' + cols.map(function (x) { return '<td style="' + TEL_TD + '">' + telFmt(c.metriche[x[0]].media, x[2]) + '</td>'; }).join('') + '<td style="' + TEL_TD + '">' + telFmt(c.passi_medi_giorno, 0) + '</td><td style="' + TEL_TD + '"></td><td style="' + TEL_TD + '"></td><td style="' + TEL_TD + '"></td></tr></tbody></table></div>' +
                        '<div style="margin-top:6px;font-size:11px;color:#6b7280">Stress, sonno e indice di attivit&agrave; non sono forniti da SiDLY. HRV e passi arrivano solo dallo storico: se vuoti, caricare o aggiornare lo storico.</div>';
                } else { m = filtroHtml + '<span style="color:#6b7280;font-size:13px">Nessuna misura nel DB per il periodo' + (affMin > 0 ? ' con questa affidabilit&agrave; minima' : '') + '.</span>'; }
                h += telBox(giorni ? 'Medie (ultimi ' + giorni + ' giorni)' : 'Medie (tutto lo storico)', m);
                // Analisi: indice di stress calcolato dal CRM (HRV), individuale o media platea
                var selStress = window.__telStressSel || 'platea';
                var optStress = '<option value="platea"' + (selStress === 'platea' ? ' selected' : '') + '>Media platea</option>' + (st.assistiti || []).map(function (a) { return '<option value="' + a.assistito_id + '"' + (String(a.assistito_id) === String(selStress) ? ' selected' : '') + '>' + escapeHtml(a.nome || a.imei) + '</option>'; }).join('');
                h += telBox('Analisi &middot; Indice di stress (HRV)',
                    '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:13px;margin-bottom:6px"><b>Vista</b> <select id="telStressSel" onchange="window.sidlyStress(this.value)" style="border:1px solid #9ca3af;border-radius:4px;padding:3px;max-width:260px">' + optStress + '</select>' +
                    '<b>Baseline</b> <select id="telStressBase" onchange="window.sidlyStress(document.getElementById(\\'telStressSel\\').value)" style="border:1px solid #9ca3af;border-radius:4px;padding:3px"><option value="full"' + (window.__telStressBase === 'rolling60' ? '' : ' selected') + '>Intero storico</option><option value="rolling60"' + (window.__telStressBase === 'rolling60' ? ' selected' : '') + '>Ultimi 60 giorni</option></select></div>' +
                    '<div id="telStressBody" style="font-size:13px;color:#6b7280"><i class="fas fa-spinner fa-spin"></i> Calcolo dell&rsquo;indice&hellip;</div>');
                // Azioni
                h += telBox('1. Carica lo storico delle misure da SiDLY (prima sempre un\\'anteprima: nulla viene scritto finch&eacute; non confermi)',
                    '<div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;font-size:13px">' +
                    '<label><input type="radio" name="telModo" id="telModoUltime" value="ultime" checked onchange="document.getElementById(\\'telDa\\').disabled = true"> <b>Ultime</b> <input id="telN" type="number" min="1" max="5000" value="1000" style="width:80px;border:1px solid #9ca3af;border-radius:4px;padding:3px"> <b>misurazioni nuove per assistito</b> (salta quelle gi&agrave; nel DB: a ogni rilancio ne aggiunge altre, partendo dalla pi&ugrave; recente; se sono meno le prende tutte)</label>' +
                    '<label><input type="radio" name="telModo" id="telModoInizio" value="inizio" onchange="document.getElementById(\\'telDa\\').disabled = true"> <b>Dall&rsquo;inizio</b> (data di attivazione di ogni braccialetto: tutti i dati)</label>' +
                    '<label><input type="radio" name="telModo" id="telModoData" value="data" onchange="document.getElementById(\\'telDa\\').disabled = false"> Da una data <input id="telDa" type="date" disabled style="border:1px solid #9ca3af;border-radius:4px;padding:3px"></label></div>' +
                    '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px"><button onclick="window.sidlyStoricoAnteprima()" style="' + SIDLY_BTN + '#0d9488">Anteprima storico</button></div>');
                h += telBox('1b. Aggiorna con le misure nuove (da oggi a ritroso, senza rileggere l&rsquo;archivio)',
                    '<div style="font-size:12px;color:#6b7280;margin-bottom:6px">Per ogni assistito legge da SiDLY (solo lettura) a partire da oggi e va indietro finch&eacute; trova misure gi&agrave; caricate, poi si ferma: aggiunge solo quelle mancanti. Si usa dopo il primo caricamento, anche periodicamente. Prima un&rsquo;anteprima: nulla viene scritto finch&eacute; non confermi.</div>' +
                    '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center"><button onclick="window.sidlyAggiornaAnteprima()" style="' + SIDLY_BTN + '#0d9488">Anteprima aggiornamento</button></div>');
                h += telBox('3. Aggiorna l&rsquo;affidabilit&agrave; sulle misure gi&agrave; presenti (nessuna misura nuova)',
                    '<div style=\"font-size:12px;color:#6b7280;margin-bottom:6px\">Per le misure gi&agrave; nel DB che non hanno l&rsquo;indice di affidabilit&agrave; (0-3), lo rilegge da SiDLY (solo lettura) e lo aggiunge a quelle righe. Non inserisce righe nuove, non cambia i valori misurati e non sovrascrive indici gi&agrave; presenti. Prima un&rsquo;anteprima: nulla viene scritto finch&eacute; non confermi.</div>' +
                    '<div style=\"display:flex;flex-wrap:wrap;gap:8px;align-items:center\"><button onclick=\"window.sidlyAffidAnteprima()\" style=\"' + SIDLY_BTN + '#0d9488\">Anteprima aggiornamento affidabilit&agrave;</button></div>');
                var optA = (st.assistiti || []).map(function (a) { return '<option value="' + a.assistito_id + '">' + escapeHtml(a.nome || a.imei) + '</option>'; }).join('');
                var elenco = '';
                (st.assistiti || []).forEach(function (a) {
                    (a.imei_precedenti || []).forEach(function (im) {
                        elenco += '<div style="font-size:13px;margin-bottom:2px">' + escapeHtml(a.nome || a.imei) + ': <b>' + escapeHtml(im) + '</b> <button onclick="window.sidlyImeiPrecRimuovi(' + a.assistito_id + ',&quot;' + escapeHtml(im) + '&quot;)" style="border:1px solid #9ca3af;border-radius:4px;background:#fff;cursor:pointer;font-size:11px;padding:1px 6px">togli</button></div>';
                    });
                });
                h += telBox('4. Braccialetti precedenti (assistiti che hanno cambiato IMEI)',
                    '<div style="font-size:12px;color:#6b7280;margin-bottom:6px">Le misure di un vecchio IMEI restano dell&rsquo;assistito: stato, medie, dataset e importazione sommano tutti i suoi braccialetti. Quando cambi l&rsquo;IMEI da &laquo;Modifica assistito&raquo; o dal confronto con SiDLY il vecchio viene registrato in automatico; qui puoi aggiungere quelli cambiati in passato. Registrare un IMEI non scrive nulla su SiDLY.</div>' +
                    (elenco || '<div style="font-size:13px;color:#6b7280;margin-bottom:6px">Nessun braccialetto precedente registrato.</div>') +
                    '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center"><select id="telImeiAss" style="border:1px solid #9ca3af;border-radius:4px;padding:3px">' + optA + '</select>' +
                    '<input id="telImeiPrec" type="text" inputmode="numeric" maxlength="17" placeholder="vecchio IMEI (15 cifre)" style="border:1px solid #9ca3af;border-radius:4px;padding:3px;width:200px">' +
                    '<button onclick="window.sidlyImeiPrecAggiungi()" style="' + SIDLY_BTN + '#0d9488">Registra braccialetto precedente</button></div>');
                h += telBox('2. Dataset delle sole misure (per le analisi statistiche)',
                    '<div style="font-size:12px;color:#6b7280;margin-bottom:6px">File CSV con una riga per assistito e istante: FC, SpO2, temperatura, passi, HRV, FR, qualit&agrave; del segnale. Solo id assistito e IMEI, nessun nome.</div>' +
                    '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center"><button id="telDatasetBtn" onclick="window.sidlyDataset()" style="' + SIDLY_BTN + '#0f766e"><i class="fas fa-download"></i> Scarica dataset misure (CSV)</button></div><div id="telDatasetEsito" style="margin-top:6px;font-size:12px"></div>');
                h += '<div id="telEsito" style="margin-top:10px"></div>';
                sidlyPanel(h);
                window.sidlyStress(selStress);
            } catch (e) { sidlyPanel('<p style="color:#b91c1c;margin:0">Errore di comunicazione: ' + escapeHtml(e.message) + '</p>'); }
        };
        function telEsito(html) { var el = document.getElementById('telEsito'); if (el) el.innerHTML = html; }
        function telDa() {
            var i = document.getElementById('telModoInizio');
            if (!i || i.checked) return 'inizio';
            return (document.getElementById('telDa') || {}).value || '';
        }
        function telModoUltime() {
            var u = document.getElementById('telModoUltime');
            if (!u || !u.checked) return null;
            var n = parseInt((document.getElementById('telN') || {}).value, 10);
            return n;
        }
        // Ultime N misurazioni: una richiesta per assistito. Anteprima = solo lettura (ultima settimana), poi conferma.
        // Valori veri letti da SiDLY (min / media / max / ultima) e affidabilita' 0-3: l'anteprima non mostra piu' solo conteggi di punti.
        function telRiepilogoHtml(an) {
            var h = '';
            var rp = an.riepilogo || [];
            var td = 'padding:0 8px;text-align:right';
            if (rp.length) {
                h += '<table style="border-collapse:collapse;font-size:12px;margin:3px 0 3px 10px"><tr style="color:#6b7280"><td style="padding:0 8px 0 0">Misura</td><td style="' + td + '">Letture</td><td style="' + td + '">Min</td><td style="' + td + '">Media</td><td style="' + td + '">Max</td><td style="' + td + '">Ultima</td></tr>';
                rp.forEach(function (m) {
                    var u = m.unita ? ' ' + escapeHtml(m.unita) : '';
                    h += '<tr><td style="padding:0 8px 0 0">' + escapeHtml(m.nome) + '</td><td style="' + td + '">' + m.n + '</td><td style="' + td + '">' + telFmt(m.min, 1) + '</td><td style="' + td + '"><b>' + telFmt(m.media, 1) + '</b></td><td style="' + td + '">' + telFmt(m.max, 1) + '</td><td style="' + td + '">' + telFmt(m.ultimo, 1) + u + '</td></tr>';
                });
                h += '</table>';
            }
            var af = an.affidabilita;
            if (af && af.complessiva && af.complessiva.n) {
                var q = function (x) { return x && x.n ? telFmt(x.media, 2) + '/3 (' + x.buone_pct + '% buone)' : '&mdash;'; };
                var lv = af.complessiva.livelli || {};
                h += '<div style="font-size:12px;margin-left:10px;color:#374151">Affidabilit&agrave; (0 = inaffidabile, 3 = ottima): battito ' + q(af.fc) + ' &middot; SpO2 ' + q(af.spo2) + ' &middot; letture a livello 0/1/2/3 = ' + [0, 1, 2, 3].map(function (k) { return lv[k] || 0; }).join('/') + '</div>';
            } else if (rp.length) {
                h += '<div style="font-size:12px;margin-left:10px;color:#92400e">Affidabilit&agrave;: SiDLY non l&rsquo;ha indicata per questa settimana.</div>';
            }
            if (af && af.valori_grezzi && af.valori_grezzi.length) {
                h += '<div style="font-size:11px;margin-left:10px;color:#6b7280">Testo di affidabilit&agrave; ricevuto da SiDLY: ' + af.valori_grezzi.map(function (g) { return '&laquo;' + escapeHtml(g.testo) + '&raquo; &times;' + g.n; }).join(', ') + '</div>';
            }
            return h;
        }
        async function telAnteprimaUltime(n) {
            if (!(n >= 1 && n <= 5000)) { telEsito('<span style="color:#b91c1c">Indica un numero di misurazioni da 1 a 5000.</span>'); return; }
            var lista = window.__telAssistiti || [];
            if (!lista.length) { telEsito('<span style="color:#b91c1c">Nessun assistito attivo con IMEI.</span>'); return; }
            var h = '<div style="font-size:13px;margin-bottom:6px">Anteprima delle <b>ultime ' + n + ' misurazioni</b> per ognuno dei ' + lista.length + ' assistiti. Solo lettura da SiDLY, nulla viene scritto.</div>';
            var okIds = [], ko = 0;
            for (var i = 0; i < lista.length; i++) {
                telEsito('<i class="fas fa-spinner fa-spin"></i> Lettura da SiDLY ' + (i + 1) + ' di ' + lista.length + ': ' + escapeHtml(lista[i].nome) + ' (solo lettura)&hellip;');
                var r = await telApi('POST', '/api/sidly/storico', telConImei({ ultime: n, assistito_id: lista[i].assistito_id, dry_run: true }, lista[i]));
                var a = (r.assistiti || [])[0] || {};
                var errore = r.esito !== 'anteprima' ? (r.errore || 'Errore') : a.errore;
                if (errore || !a.anteprima) { ko++; h += '<div style="color:#b91c1c;font-size:13px">' + escapeHtml(lista[i].nome) + ': ' + escapeHtml(errore || 'nessun dato letto') + ' &mdash; verr&agrave; saltato</div>'; continue; }
                var an = a.anteprima; var pt = an.punti || {};
                var nuoveSett = an.nuove_settimana || 0;
                okIds.push(lista[i]);
                h += '<div style="font-size:13px;margin-bottom:3px"><b>' + escapeHtml(lista[i].nome) + '</b>: attivo da ' + escapeHtml(an.inizio_da || 'data non disponibile (ultimi 12 mesi)') + ' &middot; gi&agrave; nel DB ' + (an.gia_nel_db || 0) + ' &middot; ' + (an.ultima_misura ? 'ultima misura: <b>' + escapeHtml(an.ultima_misura) + '</b>' + (an.silenzio_giorni >= 2 ? ' <span style=\"color:#b45309\">(ferma da ' + an.silenzio_giorni + ' giorni: si parte da l&igrave; e si va indietro)</span>' : '') : 'nessuna misura trovata') + ' &middot; settimana letta: ' + (an.righe || 0) + ' misurazioni, di cui <b>' + nuoveSett + '</b> non ancora nel DB &middot; l&rsquo;importazione cerca di aggiungerne fino a <b>' + n + '</b></div>' + telRiepilogoHtml(an);
            }
            if (ko) h += '<div style="font-size:12px;color:#92400e;margin-top:4px">Gli assistiti con errore (di solito IMEI non trovato su SiDLY) non vengono importati.</div>';
            window.__telUltimeOk = okIds; window.__telUltimeN = n;
            h += '<div style="font-size:12px;color:#6b7280;margin-top:6px">L&rsquo;importazione parte dalla misurazione pi&ugrave; recente non ancora nel DB e va indietro finch&eacute; ne ha aggiunte ' + n + ' per assistito (o finch&eacute; arriva all&rsquo;attivazione del braccialetto). Quante ne ha aggiunte davvero, e perch&eacute; si &egrave; fermata, lo vedi per ogni assistito al termine. Le misurazioni gi&agrave; nel DB non vengono rilette n&eacute; riscritte.</div>';
            if (okIds.length) h += '<div style="margin-top:8px"><button onclick="window.sidlyUltimeScrivi()" style="' + SIDLY_BTN + '#dc2626">Conferma e importa le ultime ' + n + ' misurazioni di ' + okIds.length + ' assistiti nel DB del CRM</button></div>';
            telEsito(h);
        }
        window.sidlyUltimeScrivi = async function () {
            var ids = window.__telUltimeOk || [], n = window.__telUltimeN || 0;
            if (!ids.length || !(n >= 1 && n <= 5000)) { telEsito('<span style="color:#b91c1c">Rifai prima l&rsquo;anteprima.</span>'); return; }
            var nomi = {}; (window.__telAssistiti || []).forEach(function (a) { nomi[a.assistito_id] = a.nome; });
            var tot = 0, fatti = 0, falliti = [], esiti = [];
            for (var i = 0; i < ids.length; i++) {
                var tg = ids[i], id = tg.assistito_id, primaDi = null, raccolte = 0, giri = 0, r = null, err = '', agg = 0, motivo = '';
                do {
                    giri++;
                    telEsito('<i class="fas fa-spinner fa-spin"></i> Importo ' + (i + 1) + ' di ' + ids.length + ': ' + escapeHtml(tg.nome) + ' (passaggio ' + giri + ', righe scritte finora ' + tot + ')&hellip;');
                    var body = telConImei({ ultime: n, assistito_id: id, conferma_scrittura: true }, tg);
                    if (primaDi) { body.prima_di = primaDi; body.raccolte = raccolte; }
                    r = await telApi('POST', '/api/sidly/storico', body);
                    var a = (r.assistiti || [])[0] || {};
                    if (r.esito !== 'eseguito') { err = r.errore || 'Errore'; break; }
                    if (a.errore) { err = a.errore; break; }
                    tot += r.righe_scritte || 0;
                    agg += a.misurazioni || 0;
                    motivo = a.motivo_fine || motivo;
                    if (a.continua) { primaDi = a.continua.prima_di; raccolte = a.continua.raccolte; }
                } while (!r.completato && giri < 20);
                if (err) falliti.push(tg.nome + ': ' + err); else fatti++;
                esiti.push({ nome: tg.nome, agg: agg, motivo: err ? 'errore' : (giri >= 20 && !r.completato ? 'limite' : motivo) });
            }
            var tot_m = 0; esiti.forEach(function (e) { tot_m += e.agg; });
            var out = '<span style="color:' + (falliti.length ? '#92400e' : '#15803d') + ';font-weight:700">Importati ' + fatti + ' assistiti su ' + ids.length + '.</span> Misurazioni nuove aggiunte: <b>' + tot_m + '</b> (righe scritte in totale, con i soli passi: ' + tot + ').' + telEsitiHtml(esiti, n);
            if (falliti.length) out += '<div style="color:#b91c1c;font-size:12px;margin-top:4px">Non riusciti (rilancia: le righe gi&agrave; scritte non si duplicano): ' + falliti.map(escapeHtml).join('; ') + '</div>';
            out += ' <button onclick="window.sidlyTelemetria()" style="' + SIDLY_BTN + '#0d9488">Aggiorna il quadro</button>';
            telEsito(out);
        };
        // Esito per assistito: quante misurazioni nuove sono state aggiunte e perche' la ricerca si e' fermata.
        function telEsitiHtml(esiti, n) {
            var etich = { richieste: 'raggiunte le ' + n + ' richieste', inizio: 'non c&rsquo;&egrave; altro da caricare: arrivato all&rsquo;attivazione del braccialetto', gia_caricate: 'trovate misure gi&agrave; caricate', limite: 'da riprendere: rilancia', errore: 'errore' };
            var h = '<div style="overflow-x:auto;margin-top:6px"><table style="border-collapse:collapse"><tr><th style="' + TEL_TH + '">Assistito</th><th style="' + TEL_TH + ';text-align:right">Nuove</th><th style="' + TEL_TH + '">Esito</th></tr>';
            esiti.forEach(function (e) {
                var corto = e.motivo !== 'richieste' && e.motivo !== 'gia_caricate' && e.agg < n;
                h += '<tr><td style="' + TEL_TD + '">' + escapeHtml(e.nome) + '</td><td style="' + TEL_TD + ';text-align:right"><b>' + e.agg + '</b></td><td style="' + TEL_TD + ';color:' + (corto ? '#92400e' : '#374151') + '">' + (etich[e.motivo] || '') + '</td></tr>';
            });
            return h + '</table></div>';
        }
        // Aggiorna con le misure nuove: da oggi a ritroso fino alle misure gia' caricate. Una richiesta per assistito (solo braccialetto attuale).
        window.sidlyAggiornaAnteprima = async function () {
            var lista = (window.__telAssistiti || []).filter(function (x) { return !x.imei; });
            if (!lista.length) { telEsito('<span style="color:#b91c1c">Nessun assistito attivo con IMEI.</span>'); return; }
            var h = '<div style="font-size:13px;margin-bottom:6px">Anteprima dell&rsquo;<b>aggiornamento con le misure nuove</b> per ' + lista.length + ' assistiti. Solo lettura da SiDLY, nulla viene scritto.</div>';
            var okIds = [], stimaTot = 0, senza = 0;
            for (var i = 0; i < lista.length; i++) {
                telEsito('<i class="fas fa-spinner fa-spin"></i> Controllo ' + (i + 1) + ' di ' + lista.length + ': ' + escapeHtml(lista[i].nome) + ' (solo lettura)&hellip;');
                var r = await telApi('POST', '/api/sidly/storico', { aggiorna: true, assistito_id: lista[i].assistito_id, dry_run: true });
                var a = (r.assistiti || [])[0] || {};
                var errore = r.esito !== 'anteprima' ? (r.errore || 'Errore') : a.errore;
                var an = a.anteprima;
                if (errore || !an) {
                    if (/Nessuna misura nel DB/.test(errore || '')) { senza++; continue; }
                    h += '<div style="color:#b91c1c;font-size:13px">' + escapeHtml(lista[i].nome) + ': ' + escapeHtml(errore || 'nessun dato letto') + ' &mdash; saltato</div>'; continue;
                }
                okIds.push(lista[i]); stimaTot += an.ultime_stima || 0;
                h += '<div style="font-size:13px;margin-bottom:2px"><b>' + escapeHtml(lista[i].nome) + '</b>: ultima misura nel DB <b>' + escapeHtml(an.ultima_nel_db || '-') + '</b> (' + telFmt(an.giorni_scoperti, 1) + ' giorni fa) &middot; nuove da aggiungere circa <b>' + (an.ultime_stima || 0) + '</b></div>';
            }
            if (senza) h += '<div style="font-size:12px;color:#92400e">' + senza + ' assistiti senza misure nel DB: per loro serve prima il primo caricamento (riquadro 1).</div>';
            window.__telAggiornaOk = okIds;
            h += '<div style="font-size:12px;color:#6b7280;margin-top:6px">Totale stimato: circa ' + stimaTot + ' misurazioni nuove in ' + okIds.length + ' assistiti. Le misure gi&agrave; nel DB non vengono riscritte.</div>';
            if (okIds.length) h += '<div style="margin-top:8px"><button onclick="window.sidlyAggiornaScrivi()" style="' + SIDLY_BTN + '#dc2626">Conferma e aggiorna ' + okIds.length + ' assistiti nel DB del CRM</button></div>';
            telEsito(h);
        };
        window.sidlyAggiornaScrivi = async function () {
            var ids = window.__telAggiornaOk || [];
            if (!ids.length) { telEsito('<span style="color:#b91c1c">Rifai prima l&rsquo;anteprima.</span>'); return; }
            var fatti = 0, falliti = [], esiti = [], tot = 0;
            for (var i = 0; i < ids.length; i++) {
                var tg = ids[i], primaDi = null, giri = 0, r = null, err = '', agg = 0, motivo = '';
                do {
                    giri++;
                    telEsito('<i class="fas fa-spinner fa-spin"></i> Aggiorno ' + (i + 1) + ' di ' + ids.length + ': ' + escapeHtml(tg.nome) + ' (passaggio ' + giri + ', misurazioni nuove finora ' + tot + ')&hellip;');
                    var body = { aggiorna: true, assistito_id: tg.assistito_id, conferma_scrittura: true };
                    if (primaDi) { body.prima_di = primaDi; }
                    r = await telApi('POST', '/api/sidly/storico', body);
                    var a = (r.assistiti || [])[0] || {};
                    if (r.esito !== 'eseguito') { err = r.errore || 'Errore'; break; }
                    if (a.errore) { err = a.errore; break; }
                    agg += a.misurazioni || 0; tot += a.misurazioni || 0;
                    motivo = a.motivo_fine || motivo;
                    if (a.continua) { primaDi = a.continua.prima_di; }
                } while (!r.completato && giri < 30);
                if (err) falliti.push(tg.nome + ': ' + err); else fatti++;
                esiti.push({ nome: tg.nome, agg: agg, motivo: err ? 'errore' : motivo });
            }
            var out = '<span style="color:' + (falliti.length ? '#92400e' : '#15803d') + ';font-weight:700">Aggiornati ' + fatti + ' assistiti su ' + ids.length + '.</span> Misurazioni nuove aggiunte: <b>' + tot + '</b>.' + telEsitiHtml(esiti, 0);
            if (falliti.length) out += '<div style="color:#b91c1c;font-size:12px;margin-top:4px">Non riusciti (rilancia: le righe gi&agrave; scritte non si duplicano): ' + falliti.map(escapeHtml).join('; ') + '</div>';
            out += ' <button onclick="window.sidlyTelemetria()" style="' + SIDLY_BTN + '#0d9488">Aggiorna il quadro</button>';
            telEsito(out);
        };
        // Aggiorna l'affidabilita' sulle misure gia' nel DB: una richiesta per assistito (e per gruppo di settimane), mai righe nuove.
        window.sidlyAffidAnteprima = async function () {
            var lista = window.__telAssistiti || [];
            if (!lista.length) { telEsito('<span style=\"color:#b91c1c\">Nessun assistito attivo con IMEI.</span>'); return; }
            var h = '<div style=\"font-size:13px;margin-bottom:6px\">Anteprima dell&rsquo;<b>aggiornamento dell&rsquo;affidabilit&agrave;</b> sulle misure gi&agrave; nel DB. Solo lettura da SiDLY, nulla viene scritto.</div>';
            var okIds = [], daAgg = 0;
            for (var i = 0; i < lista.length; i++) {
                telEsito('<i class=\"fas fa-spinner fa-spin\"></i> Controllo ' + (i + 1) + ' di ' + lista.length + ': ' + escapeHtml(lista[i].nome) + ' (solo lettura)&hellip;');
                var r = await telApi('POST', '/api/sidly/storico', telConImei({ affidabilita: true, assistito_id: lista[i].assistito_id, dry_run: true }, lista[i]));
                var a = (r.assistiti || [])[0] || {};
                var errore = r.esito !== 'anteprima' ? (r.errore || 'Errore') : a.errore;
                var an = a.anteprima;
                if (errore || !an || !an.affid_db) { h += '<div style=\"color:#6b7280;font-size:13px\">' + escapeHtml(lista[i].nome) + ': ' + escapeHtml(errore || 'niente da fare') + ' &mdash; saltato</div>'; continue; }
                var db = an.affid_db, fi = an.affid_finestra || {};
                if (!db.senza_affidabilita) { h += '<div style=\"font-size:13px;margin-bottom:3px\"><b>' + escapeHtml(lista[i].nome) + '</b>: ' + db.righe + ' misure nel DB, tutte gi&agrave; con affidabilit&agrave; &mdash; niente da aggiornare</div>'; continue; }
                okIds.push(lista[i]); daAgg += db.senza_affidabilita;
                h += '<div style=\"font-size:13px;margin-bottom:3px\"><b>' + escapeHtml(lista[i].nome) + '</b>: ' + db.righe + ' misure nel DB (dal ' + escapeHtml(db.dal) + ' al ' + escapeHtml(db.al) + ') &middot; senza affidabilit&agrave;: <b>' + db.senza_affidabilita + '</b>' +
                    (fi.da_sidly !== undefined ? ' &middot; settimana di prova: ' + fi.righe_db + ' misure da aggiornare, SiDLY ne ha indicate ' + fi.da_aggiornare : '') + '</div>' + telRiepilogoHtml(an);
            }
            window.__telAffidOk = okIds;
            h += '<div style=\"font-size:12px;color:#6b7280;margin-top:6px\">Totale: circa ' + daAgg + ' misure da aggiornare in ' + okIds.length + ' assistiti. Ogni misura aggiornata &egrave; una scrittura nel DB: se sono molte, conviene farlo in una volta sola. Se SiDLY non indica l&rsquo;affidabilit&agrave; per un istante, quella riga resta com&rsquo;&egrave;.</div>';
            if (okIds.length) h += '<div style=\"margin-top:8px\"><button onclick=\"window.sidlyAffidScrivi()\" style=\"' + SIDLY_BTN + '#dc2626\">Conferma e aggiorna l&rsquo;affidabilit&agrave; di ' + okIds.length + ' assistiti nel DB del CRM</button></div>';
            telEsito(h);
        };
        window.sidlyAffidScrivi = async function () {
            var ids = window.__telAffidOk || [];
            if (!ids.length) { telEsito('<span style=\"color:#b91c1c\">Rifai prima l&rsquo;anteprima.</span>'); return; }
            var nomi = {}; (window.__telAssistiti || []).forEach(function (a) { nomi[a.assistito_id] = a.nome; });
            var tot = 0, fatti = 0, falliti = [];
            for (var i = 0; i < ids.length; i++) {
                var tg = ids[i], id = tg.assistito_id, primaDi = null, giri = 0, r = null, err = '';
                do {
                    giri++;
                    telEsito('<i class=\"fas fa-spinner fa-spin\"></i> Aggiorno ' + (i + 1) + ' di ' + ids.length + ': ' + escapeHtml(tg.nome) + ' (passaggio ' + giri + ', misure aggiornate finora ' + tot + ')&hellip;');
                    var body = telConImei({ affidabilita: true, assistito_id: id, conferma_scrittura: true }, tg);
                    if (primaDi) { body.prima_di = primaDi; }
                    r = await telApi('POST', '/api/sidly/storico', body);
                    var a = (r.assistiti || [])[0] || {};
                    if (r.esito !== 'eseguito') { err = r.errore || 'Errore'; break; }
                    if (a.errore) { err = a.errore; break; }
                    tot += r.righe_scritte || 0;
                    if (a.continua) { primaDi = a.continua.prima_di; }
                } while (!r.completato && giri < 60);
                if (err) falliti.push(tg.nome + ': ' + err); else fatti++;
            }
            var out = '<span style=\"color:' + (falliti.length ? '#92400e' : '#15803d') + ';font-weight:700\">Affidabilit&agrave; aggiornata per ' + fatti + ' assistiti su ' + ids.length + '.</span> Misure aggiornate: ' + tot + '.';
            if (falliti.length) out += '<div style=\"color:#b91c1c;font-size:12px;margin-top:4px\">Non riusciti (rilancia: riparte solo dalle misure ancora senza affidabilit&agrave;): ' + falliti.map(escapeHtml).join('; ') + '</div>';
            out += ' <button onclick=\"window.sidlyTelemetria()\" style=\"' + SIDLY_BTN + '#0d9488\">Aggiorna il quadro</button>';
            telEsito(out);
        };
        function telConImei(body, t) { if (t && t.imei) { body.imei = t.imei; } return body; }
        window.sidlyImeiPrecAggiungi = async function () {
            var sel = document.getElementById('telImeiAss'), inp = document.getElementById('telImeiPrec');
            var imei = String((inp && inp.value) || '').replace(/\\D/g, '');
            if (!sel || !sel.value) { telEsito('<span style="color:#b91c1c">Scegli l&rsquo;assistito.</span>'); return; }
            if (!/^\\d{14,17}$/.test(imei)) { telEsito('<span style="color:#b91c1c">IMEI non valido: servono da 14 a 17 cifre.</span>'); return; }
            if (!window.confirm('Registrare ' + imei + ' come braccialetto precedente di ' + sel.options[sel.selectedIndex].text + '? Non viene scritto nulla su SiDLY.')) { return; }
            var r = await telApi('POST', '/api/sidly/telemetria/imei-precedenti', { assistito_id: Number(sel.value), imei: imei });
            if (r.esito !== 'ok') { telEsito('<span style="color:#b91c1c">' + escapeHtml(r.errore || 'Errore') + '</span>'); return; }
            window.sidlyTelemetria();
        };
        window.sidlyImeiPrecRimuovi = async function (id, imei) {
            if (!window.confirm('Togliere ' + imei + ' dai braccialetti precedenti? Le misure gi\\u00e0 scaricate restano nel DB.')) { return; }
            var r = await telApi('POST', '/api/sidly/telemetria/imei-precedenti', { assistito_id: Number(id), imei: String(imei), rimuovi: true });
            if (r.esito !== 'ok') { telEsito('<span style="color:#b91c1c">' + escapeHtml(r.errore || 'Errore') + '</span>'); return; }
            window.sidlyTelemetria();
        };
        window.sidlyStoricoAnteprima = async function () {
            var nUl = telModoUltime();
            if (nUl !== null) { return telAnteprimaUltime(nUl); }
            var da = telDa();
            telEsito('<i class="fas fa-spinner fa-spin"></i> Lettura da SiDLY (solo lettura, nulla viene scritto)&hellip;');
            var r = await telApi('POST', '/api/sidly/storico', { da: da, dry_run: true });
            if (r.esito !== 'anteprima') { telEsito('<span style="color:#b91c1c">' + escapeHtml(r.errore || 'Errore') + '</span>'); return; }
            var h = '<div style="font-size:13px;margin-bottom:6px">Anteprima su una settimana di dati, nessuna scrittura nel DB. Periodo: <b>' + (da === 'inizio' ? 'dall&rsquo;attivazione di ciascun braccialetto' : 'dal ' + escapeHtml(da)) + '</b>.</div>';
            (r.assistiti || []).forEach(function (a) {
                if (a.errore) { h += '<div style="color:#b91c1c;font-size:13px">' + escapeHtml(a.nome || a.imei) + ': ' + escapeHtml(a.errore) + '</div>'; return; }
                var an = a.anteprima || {}; var pt = an.punti || {};
                h += '<div style="font-size:13px;margin-bottom:4px"><b>' + escapeHtml(a.nome || a.imei) + '</b>: parte da ' + escapeHtml(an.inizio_da || '?') + ' (' + (an.finestre_totali || '?') + ' finestre da 7 giorni) &middot; stima righe totali ' + (an.stima_righe_totali || 0) +
                    ' &middot; passi dichiarati ' + telFmt(an.passi && an.passi.dichiarato, 0) + ' vs somma punti ' + telFmt(an.passi && an.passi.somma_punti, 0) + ' &middot; allarmi trovati ' + (an.eventi_trovati === undefined ? '?' : an.eventi_trovati) + '</div>' + telRiepilogoHtml(an);
            });
            (r.avvisi || []).forEach(function (x) { h += '<div style="font-size:12px;color:#92400e">' + escapeHtml(x) + '</div>'; });
            h += '<div style="margin-top:8px"><button onclick="window.sidlyStoricoScrivi()" style="' + SIDLY_BTN + '#dc2626">Conferma e carica lo storico nel DB del CRM</button></div>';
            telEsito(h);
        };
        window.sidlyStoricoScrivi = async function () {
            var da = telDa();
            var tot = 0, giri = 0, r = null;
            do {
                giri++;
                telEsito('<i class="fas fa-spinner fa-spin"></i> Caricamento storico, passaggio ' + giri + ' (righe scritte finora ' + tot + ')&hellip;');
                r = await telApi('POST', '/api/sidly/storico', { da: da, conferma_scrittura: true });
                if (r.esito !== 'eseguito') { telEsito('<span style="color:#b91c1c">' + escapeHtml(r.errore || 'Errore') + ' (righe scritte ' + tot + ')</span>'); return; }
                tot += r.righe_scritte || 0;
                var errs = (r.assistiti || []).filter(function (a) { return a.errore; });
                if (errs.length) { telEsito('<span style="color:#b91c1c">Interrotto: ' + errs.map(function (a) { return escapeHtml((a.nome || a.imei) + ': ' + a.errore); }).join('; ') + '. Righe scritte: ' + tot + '. Puoi rilanciare: riprende da dove si era fermato.</span>'); return; }
            } while (!r.completato && giri < 60);
            telEsito('<span style="color:#15803d;font-weight:700">' + (r.completato ? 'Storico completo.' : 'Sospeso (rilancia per proseguire).') + '</span> Righe scritte: ' + tot + '. <button onclick="window.sidlyTelemetria()" style="' + SIDLY_BTN + '#0d9488">Aggiorna il quadro</button>');
        };
        window.sidlyDataset = async function () {
            var btn = document.getElementById('telDatasetBtn'); var out = document.getElementById('telDatasetEsito');
            if (btn) btn.disabled = true;
            var parti = [], cur = '', righe = 0, pagine = 0;
            try {
                do {
                    pagine++;
                    if (out) out.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Preparazione del file: pagina ' + pagine + ' (righe ' + righe + ')&hellip;';
                    var res = await fetch('/api/sidly/telemetria/dataset' + (cur ? '?dopo=' + encodeURIComponent(cur) : ''), { credentials: 'include' });
                    if (!res.ok) {
                        var e = null; try { e = await res.json(); } catch (x) { e = null; }
                        if (out) out.innerHTML = '<span style="color:#b91c1c">' + escapeHtml((e && e.errore) || ('Errore HTTP ' + res.status)) + '</span>';
                        return;
                    }
                    parti.push(await res.text());
                    righe += Number(res.headers.get('X-Righe') || 0);
                    cur = res.headers.get('X-Prossimo-Cursore') || '';
                } while (cur && pagine < 500);
                var a = document.createElement('a');
                a.href = URL.createObjectURL(new Blob(parti, { type: 'text/csv;charset=utf-8' }));
                a.download = 'misure_sidly_' + new Date().toISOString().slice(0, 10) + '.csv';
                document.body.appendChild(a); a.click(); a.remove();
                if (out) out.innerHTML = '<span style="color:#15803d;font-weight:700">File scaricato</span>: ' + righe + ' righe' + (cur ? ' (interrotto: rilancia per il resto)' : '') + '.';
            } catch (e) {
                if (out) out.innerHTML = '<span style="color:#b91c1c">Errore: ' + escapeHtml(e.message) + '</span>';
            } finally { if (btn) btn.disabled = false; }
        };
        // Variabile globale per tenere tutti gli assistiti
        let allAssistiti = [];

        function filterAssistiti() {
            const searchTerm = document.getElementById('searchAssistitoCognome').value.toLowerCase().trim();
            
            if (!searchTerm) {
                renderAssistitiTable(allAssistiti);
                return;
            }

            const filtered = allAssistiti.filter(assistito => {
                const nomeAssistito = (assistito.nome_assistito || '').toLowerCase();
                const cognomeAssistito = (assistito.cognome_assistito || '').toLowerCase();
                const nomeCompleto = (assistito.nome || '').toLowerCase();
                const caregiverNome = (assistito.nome_caregiver || '').toLowerCase();
                const caregiverCognome = (assistito.cognome_caregiver || '').toLowerCase();
                
                return nomeAssistito.includes(searchTerm) || 
                       cognomeAssistito.includes(searchTerm) ||
                       nomeCompleto.includes(searchTerm) ||
                       caregiverNome.includes(searchTerm) ||
                       caregiverCognome.includes(searchTerm);
            });

            renderAssistitiTable(filtered);
        }

        function updateChannelsChart(leads) {
            const leadsToUse = window.allLeadsData || leads;
            const channelCounts = {};
            
            // Conta i lead per canale
            leadsToUse.forEach(lead => {
                let channel = 'Non specificato';
                
                // Cerca il canale nel campo canale o nelle note
                if (lead.canale && lead.canale.trim() !== '') {
                    channel = lead.canale;
                } else if (lead.note) {
                    // Cerca pattern comuni nelle note
                    if (lead.note.includes('Irbema') || lead.note.includes('IRBEMA')) {
                        channel = 'Irbema';
                    } else if (lead.note.includes('AON')) {
                        channel = 'AON';
                    } else if (lead.note.includes('Double You')) {
                        channel = 'Double You';
                    } else if (lead.note.includes('Excel')) {
                        channel = 'Excel Import';
                    }
                }
                
                channelCounts[channel] = (channelCounts[channel] || 0) + 1;
            });

            const total = leadsToUse.length || 1;
            const colors = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500', 'bg-pink-500', 'bg-indigo-500', 'bg-yellow-500'];
            
            const html = Object.entries(channelCounts)
                .sort(([,a], [,b]) => b - a) // Ordina per count decrescente
                .map(([channel, count], index) => {
                    const percentage = Math.round((count / total) * 100);
                    const color = colors[index % colors.length];
                    return \`
                        <div class="p-4 border-2 border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                            <div class="flex items-center justify-between mb-2">
                                <span class="text-sm font-bold text-gray-800">\${channel}</span>
                                <i class="fas fa-chart-pie text-gray-400"></i>
                            </div>
                            <div class="text-2xl font-bold text-gray-900 mb-1">\${count}</div>
                            <div class="text-xs text-gray-500 mb-2">\${percentage}% del totale</div>
                            <div class="w-full bg-gray-200 rounded-full h-2">
                                <div class="\${color} h-2 rounded-full" style="width: \${percentage}%"></div>
                            </div>
                        </div>
                    \`;
                }).join('');

            document.getElementById('channelsChart').innerHTML = html || '<p class="text-gray-400 text-sm col-span-3 text-center">Nessun dato disponibile</p>';
        }

        // ── IMPORT DA GOOGLE SHEETS (backup eCura) ──────────────────────────
        async function importFromExcel() {
            // Inietta modal di progresso
            var modalHtml = '<div id="gsheet-modal" style="position:fixed;inset:0;background:rgba(0,0,0,0.55);z-index:9999;display:flex;align-items:center;justify-content:center;">' +
                '<div style="background:#fff;border-radius:16px;padding:32px 36px;max-width:480px;width:90%;box-shadow:0 8px 40px rgba(0,0,0,0.18);">' +
                  '<div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;">' +
                    '<div style="width:40px;height:40px;background:#16a34a;border-radius:10px;display:flex;align-items:center;justify-content:center;">' +
                      '<i class="fas fa-file-excel" style="color:#fff;font-size:18px;"></i></div>' +
                    '<div><h3 style="margin:0;font-size:18px;font-weight:700;color:#111827;">Import Google Sheets</h3>' +
                    '<p style="margin:0;font-size:13px;color:#6b7280;">Backup eCura — leads form</p></div></div>' +
                  '<div id="gsheet-status" style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:10px;padding:16px;margin-bottom:20px;min-height:80px;">' +
                    '<p style="margin:0;color:#374151;font-size:14px;">🔄 Connessione al foglio Google Sheets...</p></div>' +
                  '<div style="display:flex;gap:10px;justify-content:flex-end;">' +
                    '<button id="gsheet-dry-btn" onclick="gsheetRunDry()" style="padding:10px 18px;border:1px solid #d1d5db;border-radius:8px;background:#fff;cursor:pointer;font-size:14px;font-weight:600;color:#374151;">🔍 Test (Dry Run)</button>' +
                    '<button id="gsheet-import-btn" onclick="gsheetRunImport()" style="padding:10px 18px;border:none;border-radius:8px;background:#16a34a;color:#fff;cursor:pointer;font-size:14px;font-weight:600;">✅ Importa</button>' +
                    '<button onclick="document.getElementById(&quot;gsheet-modal&quot;).remove()" style="padding:10px 18px;border:1px solid #d1d5db;border-radius:8px;background:#fff;cursor:pointer;font-size:14px;color:#6b7280;">✕ Chiudi</button>' +
                  '</div></div></div>';
            document.body.insertAdjacentHTML('beforeend', modalHtml);

            // Verifica connessione al foglio (dry run silenzioso)
            var statusEl = document.getElementById('gsheet-status');
            if (statusEl) statusEl.innerHTML = '<p style="color:#374151;font-size:14px;">⏳ Verifica accesso al foglio...</p>';
            try {
                var checkRes = await fetch('/api/import/gsheet', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ dryRun: true })
                });
                var checkData = await checkRes.json();
                var statusEl = document.getElementById('gsheet-status');
                if (statusEl) {
                    if (checkData.success) {
                        statusEl.innerHTML =
                            '<p style="margin:0 0 8px;color:#16a34a;font-weight:600;font-size:14px;">✅ Foglio accessibile</p>' +
                            '<p style="margin:0;font-size:13px;color:#374151;">📊 Righe lette: <strong>' + checkData.rowsRead + '</strong></p>' +
                            '<p style="margin:4px 0 0;font-size:13px;color:#374151;">🆕 Nuovi lead (anteprima): <strong>' + checkData.imported + '</strong> &nbsp;|&nbsp; 🔄 Da aggiornare: <strong>' + checkData.updated + '</strong></p>' +
                            (checkData.skipped > 0 ? '<p style="margin:4px 0 0;font-size:12px;color:#6b7280;">⏭️ Già presenti / senza email: ' + checkData.skipped + '</p>' : '') +
                            '<p style="margin:8px 0 0;font-size:12px;color:#6b7280;">Clicca <strong>Importa</strong> per salvare nel database, oppure <strong>Test</strong> per un dry run dettagliato.</p>';
                    } else {
                        // Mostra warning ma NON disabilitare il bottone Importa —
                        // l'errore può essere transitorio (Worker occupato, timeout).
                        // L'utente può comunque provare il dry run o l'import direttamente.
                        statusEl.innerHTML =
                            '<p style="margin:0 0 6px;color:#d97706;font-weight:600;font-size:14px;">⚠️ Verifica non riuscita</p>' +
                            '<p style="margin:0;font-size:13px;color:#374151;">' + (checkData.message || checkData.error || 'Errore transitorio') + '</p>' +
                            '<p style="margin:8px 0 0;font-size:12px;color:#6b7280;">Puoi comunque cliccare <strong>Test (Dry Run)</strong> o <strong>Importa</strong> per riprovare.</p>';
                    }
                }
            } catch (e) {
                var statusEl2 = document.getElementById('gsheet-status');
                if (statusEl2) statusEl2.innerHTML =
                    '<p style="margin:0 0 6px;color:#d97706;font-weight:600;font-size:14px;">⚠️ Verifica non riuscita (errore di rete)</p>' +
                    '<p style="margin:8px 0 0;font-size:12px;color:#6b7280;">Puoi comunque cliccare <strong>Test (Dry Run)</strong> o <strong>Importa</strong> per riprovare.</p>';
            }
        }
        window.importFromExcel = importFromExcel;

        async function gsheetRunDry() {
            var statusEl = document.getElementById('gsheet-status');
            if (statusEl) statusEl.innerHTML = '<p style="color:#374151;font-size:14px;">🔍 Esecuzione dry run...</p>';
            document.getElementById('gsheet-dry-btn').disabled = true;
            try {
                var res = await fetch('/api/import/gsheet', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ dryRun: true })
                });
                var data = await res.json();
                if (statusEl) {
                    statusEl.innerHTML =
                        '<p style="margin:0 0 8px;font-weight:600;font-size:14px;color:#1d4ed8;">🔍 Dry Run completato</p>' +
                        '<p style="margin:0;font-size:13px;color:#374151;">📊 Righe lette: <strong>' + data.rowsRead + '</strong></p>' +
                        '<p style="margin:4px 0;font-size:13px;">🆕 Nuovi: <strong>' + data.imported + '</strong> &nbsp;|&nbsp; 🔄 Aggiornamenti: <strong>' + data.updated + '</strong> &nbsp;|&nbsp; ⏭️ Skip: <strong>' + data.skipped + '</strong></p>' +
                        (data.errors > 0 ? '<p style="margin:4px 0;font-size:13px;color:#dc2626;">❌ Errori: ' + data.errors + ' — ' + (data.errorDetails || []).slice(0, 3).join('; ') + '</p>' : '') +
                        '<p style="margin:8px 0 0;font-size:12px;color:#6b7280;font-style:italic;">Nessun dato è stato salvato. Clicca <strong>Importa</strong> per procedere.</p>';
                }
            } catch (e) {
                if (statusEl) statusEl.innerHTML = '<p style="color:#dc2626;font-size:14px;">❌ ' + e.message + '</p>';
            }
            document.getElementById('gsheet-dry-btn').disabled = false;
        }
        window.gsheetRunDry = gsheetRunDry;

        async function gsheetRunImport() {
            if (!confirm("Importare i lead dal foglio Google Sheets eCura?\\n\\nI lead già presenti nel DB saranno aggiornati solo nei campi vuoti.\\nNessun lead esistente sarà cancellato.")) return;
            var statusEl = document.getElementById('gsheet-status');
            if (statusEl) statusEl.innerHTML = '<p style="color:#374151;font-size:14px;">⏳ Import in corso...</p>';
            document.getElementById('gsheet-import-btn').disabled = true;
            document.getElementById('gsheet-dry-btn').disabled = true;
            try {
                var res = await fetch('/api/import/gsheet', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ dryRun: false })
                });
                var data = await res.json();
                if (statusEl) {
                    if (data.success) {
                        statusEl.innerHTML =
                            '<p style="margin:0 0 8px;font-weight:700;font-size:15px;color:#16a34a;">✅ Import completato!</p>' +
                            '<p style="margin:0;font-size:13px;">🆕 Nuovi lead importati: <strong>' + data.imported + '</strong></p>' +
                            '<p style="margin:4px 0;font-size:13px;">🔄 Lead aggiornati: <strong>' + data.updated + '</strong></p>' +
                            '<p style="margin:4px 0;font-size:13px;">⏭️ Già presenti / skip: <strong>' + data.skipped + '</strong></p>' +
                            (data.errors > 0 ? '<p style="margin:4px 0;font-size:13px;color:#dc2626;">❌ Errori: ' + data.errors + '</p>' : '');
                        // Ricarica dati dashboard
                        setTimeout(function() {
                            if (typeof window.loadLeadsData === 'function') window.loadLeadsData();
                            else if (typeof window.loadAssistitiData === 'function') window.loadAssistitiData();
                        }, 800);
                    } else {
                        statusEl.innerHTML = '<p style="color:#dc2626;font-weight:600;">❌ Import fallito: ' + (data.error || 'Errore sconosciuto') + '</p>';
                    }
                }
            } catch (e) {
                if (statusEl) statusEl.innerHTML = '<p style="color:#dc2626;font-size:14px;">❌ ' + e.message + '</p>';
            }
            document.getElementById('gsheet-import-btn').disabled = false;
            document.getElementById('gsheet-dry-btn').disabled = false;
        }
        window.gsheetRunImport = gsheetRunImport;

        async function importFromIrbema() {
            if (!confirm("Vuoi importare i lead da Irbema (HubSpot)?\\n\\nQuesta operazione:\\n- Scaricherà i nuovi lead da HubSpot\\n- Filtrerà solo i lead da ecura.it\\n- Aggiornerà il database\\n\\nProcedi?")) {
                return;
            }
            
            try {
                const response = await fetch('/api/import/irbema', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' }
                });
                
                const result = await response.json();
                
                if (result.success) {
                    alert("✅ Import Irbema completato!\\n\\n" +
                          'Lead importati: ' + result.imported + "\\n" +
                          'Lead skippati: ' + result.skipped + "\\n" +
                          'Totale contatti: ' + result.total + "\\n" +
                          'Pagine processate: ' + result.pages);
                    
                    // Ricarica la tabella assistiti
                    if (typeof window.loadAssistitiData === 'function') {
                        window.loadAssistitiData();
                    } else {
                        // Fallback: reload pagina
                        location.reload();
                    }
                    
                    // ✅ Aggiorna statistiche canale eCura dopo import
                    if (typeof loadEcuraChannelStats === 'function') {
                        setTimeout(() => loadEcuraChannelStats(), 1500);
                    }
                } else {
                    const errMsg = result.error + (result.details ? "\\n\\nDettagli: " + result.details : '');
                    alert('Errore import: ' + errMsg);
                }
            } catch (error) {
                alert('Errore di comunicazione: ' + error.message);
            }
        }
        window.importFromIrbema = importFromIrbema;

        function importFromAON() {
            alert("🔄 Import da AON\\n\\nFunzionalità in sviluppo.\\n\\nEndpoint: POST /api/import/aon\\n\\nQuesta funzionalità permetterà di importare lead dal partner AON.");
        }
        window.importFromAON = importFromAON;

        function importFromDoubleYou() {
            alert("🔄 Import da DoubleYou\\n\\nFunzionalità in sviluppo.\\n\\nEndpoint: POST /api/import/doubleyou\\n\\nQuesta funzionalità permetterà di importare lead dal partner DoubleYou.");
        }
        window.importFromDoubleYou = importFromDoubleYou;

        // 🗑️ CLEAN IMPORT: Cancella e reimporta i 129 lead dall'Excel

        // ========== NUOVO ASSISTITO ==========
        const NEW_PREZZI_ECURA = {
            'eCura FAMILY': { BASE: 390, AVANZATO: 690, rinnovo_BASE: 200, rinnovo_AVANZATO: 500 },
            'eCura PRO':    { BASE: 480, AVANZATO: 840, rinnovo_BASE: 240, rinnovo_AVANZATO: 600 },
            'eCura PREMIUM':{ BASE: 590, AVANZATO: 990, rinnovo_BASE: 300, rinnovo_AVANZATO: 750 }
        };
        function updateNewPrezzi() {
            const servizio = document.getElementById('newAssistitoServizio')?.value || 'eCura PRO';
            const piano    = document.getElementById('newAssistitoPiano')?.value    || 'AVANZATO';
            const prezzi   = NEW_PREZZI_ECURA[servizio] || NEW_PREZZI_ECURA['eCura PRO'];
            const prezzo   = prezzi[piano];
            const rinnovo  = prezzi['rinnovo_' + piano];
            const sel = document.getElementById('newAssistitoPiano');
            if (sel) {
                sel.options[0].text = 'BASE - \u20ac' + prezzi.BASE + '/anno';
                sel.options[1].text = 'AVANZATO - \u20ac' + prezzi.AVANZATO + '/anno';
            }
            const box = document.getElementById('newAssistitoPrezzoLabel');
            if (box) box.textContent = servizio + ' - ' + piano + ': EUR ' + prezzo + '/anno (rinnovo EUR ' + rinnovo + ')';
        }
        window.updateNewPrezzi = updateNewPrezzi;

        async function nuovoAssistito() {
            // Reset form
            const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val || ''; };
            setVal('newAssistitoNome', '');
            setVal('newAssistitoCognome', '');
            setVal('newAssistitoEmail', '');
            setVal('newAssistitoTelefono', '');
            setVal('newAssistitoIMEI', '');
            setVal('newAssistitoServizio', 'eCura PRO');
            setVal('newAssistitoPiano', 'AVANZATO');
            setTimeout(() => updateNewPrezzi(), 50);
            setVal('newAssistitoNomeCaregiver', '');
            setVal('newAssistitoCognomeCaregiver', '');
            setVal('newAssistitoParentela', '');
            setVal('newAssistitoLeadId', '');
            // Apri modal
            const modal = document.getElementById('newAssistitoModal');
            if (modal) {
                modal.classList.remove('hidden');
                document.body.style.overflow = 'hidden';
            }
        }
        window.nuovoAssistito = nuovoAssistito;

        async function saveNewAssistito() {
            const nome = document.getElementById('newAssistitoNome')?.value?.trim();
            const cognome = document.getElementById('newAssistitoCognome')?.value?.trim();
            const email = document.getElementById('newAssistitoEmail')?.value?.trim() || '';
            const telefono = document.getElementById('newAssistitoTelefono')?.value?.trim() || '';
            const imei = document.getElementById('newAssistitoIMEI')?.value?.trim() || '';
            const servizio = document.getElementById('newAssistitoServizio')?.value || 'eCura PRO';
            const piano = document.getElementById('newAssistitoPiano')?.value || 'AVANZATO';
            const nomeCaregiver = document.getElementById('newAssistitoNomeCaregiver')?.value?.trim() || '';
            const cognomeCaregiver = document.getElementById('newAssistitoCognomeCaregiver')?.value?.trim() || '';
            const parentela = document.getElementById('newAssistitoParentela')?.value?.trim() || '';
            const leadId = document.getElementById('newAssistitoLeadId')?.value?.trim() || '';

            if (!nome || !cognome) {
                alert('⚠️ Nome e Cognome sono obbligatori!');
                return;
            }

            try {
                const response = await fetch('/api/assistiti', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        nome, cognome,
                        nome_assistito: nome,
                        cognome_assistito: cognome,
                        email, telefono,
                        imei: imei || undefined,
                        servizio, piano,
                        nome_caregiver: nomeCaregiver,
                        cognome_caregiver: cognomeCaregiver,
                        parentela_caregiver: parentela,
                        lead_id: leadId || undefined,
                        status: 'ATTIVO'
                    })
                });
                const result = await response.json();
                if (result.success) {
                    alert('✅ Assistito ' + nome + ' ' + cognome + ' creato con successo!');
                    closeModal('newAssistitoModal');
                    loadDashboardData();
                } else {
                    alert('❌ Errore: ' + (result.error || 'Errore sconosciuto'));
                }
            } catch (error) {
                alert('❌ Errore: ' + error.message);
            }
        }
        window.saveNewAssistito = saveNewAssistito;

        // ── REPORT SEO ──────────────────────────────────────────────────────
        const LIVE_REPORT_URL = '/api/analytics/live-seo-report'; // percorso relativo: stesso dominio della pagina (evita CORS su preview/alias)

        // Date del report: «ieri» e fine effettiva dei dati (stessi lag del motore: valori iniettati da PARAMS, mai scritti a mano)
        const REPORT_LAG = { ga4: ${REPORT_PARAMS.ga4LagDays}, gsc: ${REPORT_PARAMS.gscFreshLagDays} };
        function _romeDay(offsetDays) {
          const d = new Date(Date.now() + offsetDays * 86400000);
          return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
        }
        function _itDay(iso) { return iso.slice(8,10) + '/' + iso.slice(5,7) + '/' + iso.slice(0,4); }
        (function() {
          const el = document.getElementById('reportPeriodoLabel');
          if (el) el.textContent = 'Periodo richiesto: 09/08/2026 \u2192 ' + _itDay(_romeDay(-1)) + ' (ieri) \u00b7 dati effettivi: GA4 fino al ' + _itDay(_romeDay(-REPORT_LAG.ga4)) + ', Search Console fino al ' + _itDay(_romeDay(-REPORT_LAG.gsc)) + ' al massimo (ultimo giorno completo indicato da Google)';
        })();

        // Genera report dal 9/8/2026 a ieri
        async function generaReportPeriodo() {
            const yesterday = _romeDay(-1);
            const url = LIVE_REPORT_URL + '?startDate=2026-08-09&endDate=' + yesterday;
            await _fetchEApriReport('btnReportPeriodo', 'reportPeriodoIcon', '\ud83d\udcca', url,
                'Report 09/08/2026 \u2192 ' + _itDay(yesterday) + ' aperto in nuova scheda!');
        }
        window.generaReportPeriodo = generaReportPeriodo;

        // Report rolling 30gg
        async function generaEApriReportLive() {
            await _fetchEApriReport('btnReportLive', 'reportLiveIcon', '🌐', LIVE_REPORT_URL,
                'Report live (ultimi 30 gg) aperto in nuova scheda!');
        }
        window.generaEApriReportLive = generaEApriReportLive;

        // Helper condiviso fetch + apri blob
        async function _fetchEApriReport(btnId, iconId, iconDefault, url, successMsg) {
            const btn  = document.getElementById(btnId);
            const icon = document.getElementById(iconId);
            const resEl = document.getElementById('reportLiveResult');
            const msg  = document.getElementById('reportLiveMsg');
            const spin = document.getElementById('reportLiveSpinner');
            if (!btn) return;
            btn.disabled = true;
            btn.style.opacity = '0.7';
            if (icon) icon.textContent = '⏳';
            if (resEl)  resEl.classList.remove('hidden');
            if (msg)  msg.textContent  = 'Connessione a GA4 + CRM in corso…';
            if (spin) spin.style.display = 'inline-block';
            try {
                const r = await fetch(url, { credentials: 'same-origin' });
                if (!r.ok) {
                    // Mostra il motivo restituito dal server (controllo di quadratura, credenziali, eccezione) invece del solo codice HTTP
                    let reason = '';
                    try {
                        const raw = await r.text();
                        try {
                            const j = JSON.parse(raw);
                            reason = j.error || '';
                            if (Array.isArray(j.failures) && j.failures.length) reason += ': ' + j.failures.map(function (f) { return f.label + ' — ' + f.value; }).join(' | ');
                        } catch (_) {
                            reason = raw.replace(/<[^>]*>/g, ' ').replace(/\\s+/g, ' ').trim();
                        }
                    } catch (_) {}
                    throw new Error('HTTP ' + r.status + (reason ? ' · ' + reason.slice(0, 400) : ''));
                }
                const html = await r.text();
                const blob = new Blob([html], { type: 'text/html; charset=utf-8' });
                const blobUrl = URL.createObjectURL(blob);
                window.open(blobUrl, '_blank');
                setTimeout(() => URL.revokeObjectURL(blobUrl), 15000);
                if (msg)  msg.textContent  = '✅ ' + successMsg;
                if (icon) icon.textContent = iconDefault;
                if (spin) spin.style.display = 'none';
                setTimeout(() => { if (resEl) resEl.classList.add('hidden'); }, 4000);
            } catch(err) {
                if (msg)  msg.textContent  = '❌ Errore: ' + err.message;
                if (icon) icon.textContent = '❌';
                if (spin) spin.style.display = 'none';
                console.error('Report SEO error:', err);
            } finally {
                btn.disabled = false;
                btn.style.opacity = '1';
            }
        }
    </script>

    <!-- MODAL: EDIT ASSISTITO -->
    <div id="editAssistitoModal" class="hidden fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div class="bg-white rounded-lg shadow-2xl max-w-3xl w-full mx-4 max-h-screen overflow-y-auto">
            <div class="gradient-bg text-white px-6 py-4 rounded-t-lg flex justify-between items-center">
                <h3 class="text-xl font-bold">✏️ Modifica Assistito</h3>
                <button onclick="closeModal('editAssistitoModal')" class="text-white hover:text-gray-200 text-2xl">&times;</button>
            </div>
            <div class="p-6">
                <input type="hidden" id="editAssistitoId">
                
                <h4 class="font-bold text-gray-700 mb-3 border-b pb-2">👤 Dati Assistito</h4>
                <div class="grid grid-cols-2 gap-4 mb-6">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Nome *</label>
                        <input type="text" id="editNomeAssistito" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Cognome *</label>
                        <input type="text" id="editCognomeAssistito" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input type="email" id="editEmailAssistito" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Telefono</label>
                        <input type="tel" id="editTelefonoAssistito" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">IMEI Dispositivo *</label>
                        <input type="text" id="editIMEI" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Servizio</label>
                        <select id="editServizioAssistito" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" onchange="updatePrezziServizio()">
                            <option value="eCura FAMILY">eCura FAMILY (SiDLY CARE PRO)</option>
                            <option value="eCura PRO">eCura PRO (SiDLY CARE PRO)</option>
                            <option value="eCura PREMIUM">eCura PREMIUM (SiDLY VITAL CARE)</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Piano</label>
                        <select id="editPianoAssistito" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" onchange="updatePrezziServizio()">
                            <option value="BASE" data-prezzo="480">BASE - €480/anno</option>
                            <option value="AVANZATO" data-prezzo="840">AVANZATO - €840/anno</option>
                        </select>
                        <div id="prezzoInfo" class="mt-2 text-sm text-gray-600"></div>
                    </div>
                </div>
                
                <h4 class="font-bold text-gray-700 mb-3 border-b pb-2">👨‍👩‍👦 Dati Caregiver</h4>
                <div class="grid grid-cols-2 gap-4 mb-6">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Nome Caregiver</label>
                        <input type="text" id="editNomeCaregiver" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Cognome Caregiver</label>
                        <input type="text" id="editCognomeCaregiver" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                    </div>
                    <div class="col-span-2">
                        <label class="block text-sm font-medium text-gray-700 mb-1">Parentela</label>
                        <input type="text" id="editParentela" placeholder="es. Figlio, Figlia, Coniuge..." class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                    </div>
                </div>
                
                <div class="flex justify-end gap-3">
                    <button onclick="closeModal('editAssistitoModal')" class="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition">
                        Annulla
                    </button>
                    <button onclick="saveEditAssistito()" class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                        💾 Salva Modifiche
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- MODAL: NUOVO ASSISTITO -->
    <div id="newAssistitoModal" class="hidden fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div class="bg-white rounded-lg shadow-2xl max-w-3xl w-full mx-4 max-h-screen overflow-y-auto">
            <div class="gradient-bg text-white px-6 py-4 rounded-t-lg flex justify-between items-center">
                <h3 class="text-xl font-bold">👤 Nuovo Assistito</h3>
                <button onclick="closeModal('newAssistitoModal')" class="text-white hover:text-gray-200 text-2xl">&times;</button>
            </div>
            <div class="p-6">
                <h4 class="font-bold text-gray-700 mb-3 border-b pb-2">👤 Dati Assistito</h4>
                <div class="grid grid-cols-2 gap-4 mb-6">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Nome *</label>
                        <input type="text" id="newAssistitoNome" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Cognome *</label>
                        <input type="text" id="newAssistitoCognome" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input type="email" id="newAssistitoEmail" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Telefono</label>
                        <input type="tel" id="newAssistitoTelefono" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">IMEI Dispositivo</label>
                        <input type="text" id="newAssistitoIMEI" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500" placeholder="es. 868298060656916">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Servizio</label>
                        <select id="newAssistitoServizio" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500" onchange="updateNewPrezzi()">
                            <option value="eCura FAMILY">eCura FAMILY (SiDLY CARE PRO)</option>
                            <option value="eCura PRO" selected>eCura PRO (SiDLY CARE PRO)</option>
                            <option value="eCura PREMIUM">eCura PREMIUM (SiDLY VITAL CARE)</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Piano</label>
                        <select id="newAssistitoPiano" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500" onchange="updateNewPrezzi()">
                            <option value="BASE">BASE - €480/anno</option>
                            <option value="AVANZATO" selected>AVANZATO - €840/anno</option>
                        </select>
                    </div>
                    <div class="col-span-2">
                        <div id="newAssistitoPrezzoBox" class="bg-green-50 border border-green-200 rounded-lg px-4 py-3">
                            <span class="font-semibold text-green-800 text-sm" id="newAssistitoPrezzoLabel">💶 eCura PRO – AVANZATO: €840/anno (rinnovo €600)</span>
                        </div>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Collega Lead (opzionale)</label>
                        <input type="text" id="newAssistitoLeadId" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500" placeholder="es. LEAD-IRBEMA-00001">
                    </div>
                </div>
                <h4 class="font-bold text-gray-700 mb-3 border-b pb-2">👨‍👩‍👦 Dati Caregiver</h4>
                <div class="grid grid-cols-2 gap-4 mb-6">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Nome Caregiver</label>
                        <input type="text" id="newAssistitoNomeCaregiver" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Cognome Caregiver</label>
                        <input type="text" id="newAssistitoCognomeCaregiver" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500">
                    </div>
                    <div class="col-span-2">
                        <label class="block text-sm font-medium text-gray-700 mb-1">Parentela</label>
                        <input type="text" id="newAssistitoParentela" placeholder="es. Figlio, Figlia, Coniuge..." class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500">
                    </div>
                </div>
                <div class="flex justify-end gap-3">
                    <button onclick="closeModal('newAssistitoModal')" class="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition">Annulla</button>
                    <button onclick="saveNewAssistito()" class="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">✅ Crea Assistito</button>
                </div>
            </div>
        </div>
    </div>

    ${autoImportScript}
</body>
</html>
`

export const leads_dashboard = `<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard Leads - TeleMedCare V12.0</title>
  <link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon-180.png">
  <link rel="manifest" href="/manifest.json">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-title" content="eCura">
  <meta name="theme-color" content="#1d6ab9">
    <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        * { font-family: 'Inter', sans-serif; }
        .gradient-bg { background: linear-gradient(135deg, #10b981 0%, #059669 100%); }
        .card-hover { transition: all 0.3s ease; }
        .card-hover:hover { transform: translateY(-2px); box-shadow: 0 10px 25px rgba(0,0,0,0.1); }
        .overflow-x-auto { overflow-x: auto; }
        table { min-width: 1400px; } /* Permette scroll orizzontale se necessario */
    </style>
</head>
<body class="bg-gray-50">
    <!-- Header -->
    <header class="gradient-bg text-white shadow-lg">
        <div class="container mx-auto px-6 py-4">
            <div class="flex items-center justify-between">
                <div class="flex items-center space-x-4">
                    <i class="fas fa-users text-3xl"></i>
                    <div>
                        <h1 class="text-2xl font-bold">Dashboard Leads Modulare</h1>
                        <p class="text-green-100">Aggregazione dati dai 6 moduli Leads specializzati</p>
                    </div>
                </div>
                <div class="flex space-x-4">
                    <button onclick="openNewLeadModal()" class="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg transition-all">
                        <i class="fas fa-plus mr-2"></i>Nuovo Lead
                    </button>
                    <a href="/" class="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg transition-all">
                        <i class="fas fa-home mr-2"></i>Home
                    </a>
                    <a href="/dashboard" class="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg transition-all">
                        <i class="fas fa-chart-line mr-2"></i>Dashboard
                    </a>
                </div>
            </div>
        </div>
    </header>

    <div class="container mx-auto px-2 sm:px-3 lg:px-4 xl:px-6 py-8" style="max-width: 98%;">
        <!-- Statistiche Lead -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div class="bg-white p-6 rounded-xl shadow-sm card-hover border-l-4 border-blue-500">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-gray-600 text-sm mb-1">Lead Totali</p>
                        <p class="text-3xl font-bold text-blue-600" id="totalLeads">-</p>
                        <p class="text-xs text-green-600 mt-1">
                            <i class="fas fa-arrow-up mr-1"></i>
                            <span id="leadsGrowth">+0%</span> vs mese scorso
                        </p>
                    </div>
                    <i class="fas fa-users text-3xl text-blue-500"></i>
                </div>
            </div>

            <div class="bg-white p-6 rounded-xl shadow-sm card-hover border-l-4 border-green-500">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-gray-600 text-sm mb-1">Tasso Conversione</p>
                        <p class="text-3xl font-bold text-green-600" id="conversionRate">-</p>
                        <p class="text-xs text-gray-500 mt-1">Lead → Contratto</p>
                    </div>
                    <i class="fas fa-percentage text-3xl text-green-500"></i>
                </div>
            </div>

            <div class="bg-white p-6 rounded-xl shadow-sm card-hover border-l-4 border-purple-500">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-gray-600 text-sm mb-1">Lead Oggi</p>
                        <p class="text-3xl font-bold text-purple-600" id="leadsToday">-</p>
                        <p class="text-xs text-gray-500 mt-1">Ultime 24h</p>
                    </div>
                    <i class="fas fa-calendar-day text-3xl text-purple-500"></i>
                </div>
            </div>

            <div class="bg-white p-6 rounded-xl shadow-sm card-hover border-l-4 border-orange-500">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-gray-600 text-sm mb-1">Valore Totale</p>
                        <p class="text-3xl font-bold text-orange-600" id="totalValue">-</p>
                        <p class="text-xs text-gray-500 mt-1">Contratti attivi</p>
                    </div>
                    <i class="fas fa-euro-sign text-3xl text-orange-500"></i>
                </div>
            </div>
        </div>

        <!-- Grafici Distribuzione -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <!-- Servizi -->
            <div class="bg-white p-6 rounded-xl shadow-sm">
                <h3 class="text-lg font-bold text-gray-800 mb-4 flex items-center">
                    <i class="fas fa-chart-pie text-blue-500 mr-2"></i>
                    Per Servizio
                </h3>
                <div id="servicesBreakdown" class="space-y-3">
                    <!-- Populated by JS -->
                </div>
            </div>

            <!-- Piani -->
            <div class="bg-white p-6 rounded-xl shadow-sm">
                <h3 class="text-lg font-bold text-gray-800 mb-4 flex items-center">
                    <i class="fas fa-layer-group text-green-500 mr-2"></i>
                    Per Piano
                </h3>
                <div id="plansBreakdown" class="space-y-3">
                    <!-- Populated by JS -->
                </div>
            </div>

            <!-- Fonti -->
            <div class="bg-white p-6 rounded-xl shadow-sm">
                <h3 class="text-lg font-bold text-gray-800 mb-4 flex items-center">
                    <i class="fas fa-source text-purple-500 mr-2"></i>
                    Per Fonte
                </h3>
                <div id="channelsBreakdown" class="space-y-3">
                    <!-- Populated by JS -->
                </div>
            </div>
        </div>

        <!-- eCura Form: Fonti di Provenienza (Meta / Google / Altro) -->
        <div class="bg-white rounded-xl shadow-sm p-6 mb-8">
            <div class="flex items-center justify-between mb-4">
                <h3 class="text-lg font-bold text-gray-800 flex items-center">
                    <i class="fas fa-bullhorn text-blue-500 mr-2"></i>
                    Form eCura — Fonti di Provenienza
                </h3>
                <div class="flex items-center gap-3">
                    <button id="btnLeadsSyncChannels" onclick="leadssSyncEcuraChannels()" class="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1 hover:bg-blue-700 transition" title="Ricalcola statistiche canali eCura">
                        <i class="fas fa-sync-alt"></i> Sincronizza canali
                    </button>
                    <span class="text-xs text-gray-400" id="leadsEcuraChannelUpdated">Caricamento...</span>
                </div>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-4" id="leadsEcuraChannelGrid">
                <div class="text-center text-gray-400 text-sm col-span-4 py-4">
                    <i class="fas fa-spinner fa-spin mr-2"></i>Caricamento statistiche canale...
                </div>
            </div>
        </div>

        <!-- ═══════════════════════════════════════════════════════════════
             STATISTICHE CODICI SCONTO PER CANALE / CODICE
        ═══════════════════════════════════════════════════════════════ -->
        <div class="bg-white rounded-xl shadow-sm p-6 mb-8">
            <div class="flex items-center justify-between mb-5">
                <h3 class="text-lg font-bold text-gray-800 flex items-center">
                    <i class="fas fa-tag text-orange-500 mr-2"></i>
                    Sconti Applicati — Riepilogo per Canale / Codice Sconto
                </h3>
                <span class="text-xs text-gray-400" id="discountStatsUpdated">Caricamento...</span>
            </div>

            <!-- KPI globali -->
            <div class="grid grid-cols-3 gap-4 mb-6" id="discountKpiGrid">
                <div class="text-center text-gray-400 text-sm col-span-3 py-2">
                    <i class="fas fa-spinner fa-spin mr-2"></i>Caricamento...
                </div>
            </div>

            <!-- Ripartizione per codice sconto -->
            <div id="discountByCodeTable" class="overflow-x-auto">
                <!-- Populated by JS -->
            </div>
        </div>

        <!-- Tabella Lead Dettagliata -->
        <div class="bg-white rounded-xl shadow-sm p-6">
            <div class="flex items-center justify-between mb-6">
                <h3 class="text-lg font-bold text-gray-800 flex items-center">
                    <i class="fas fa-table text-blue-500 mr-2"></i>
                    Tutti i Lead
                </h3>
                <div class="flex space-x-2">
                    <input 
                        type="text" 
                        id="searchCognome" 
                        class="border border-gray-300 rounded-lg px-3 py-2 text-sm w-64" 
                        placeholder="🔍 Cerca per cognome..."
                        onkeyup="applyFilters()"
                    />
                    <!-- Filtro unificato Fonte/Canale: canali eCura + altre fonti, popolato dinamicamente -->
                    <select id="filterFonte" class="border border-gray-300 rounded-lg px-3 py-2 text-sm" onchange="applyFilters()">
                        <option value="">Tutte le Fonti</option>
                        <!-- Popolato dinamicamente da loadLeadsData() -->
                    </select>
                    <!-- filterSorgente nascosto: mantenuto per compatibilità ma non più mostrato -->
                    <select id="filterSorgente" class="hidden" onchange="applyFilters()"><option value=""></option></select>
                    <select id="filterServizio" class="border border-gray-300 rounded-lg px-3 py-2 text-sm" onchange="applyFilters()">
                        <option value="">Tutti i Servizi</option>
                        <option value="FAMILY">FAMILY</option>
                        <option value="PRO">PRO</option>
                        <option value="PREMIUM">PREMIUM</option>
                    </select>
                    <select id="filterPiano" class="border border-gray-300 rounded-lg px-3 py-2 text-sm" onchange="applyFilters()">
                        <option value="">Tutti i Piani</option>
                        <option value="BASE">BASE</option>
                        <option value="AVANZATO">AVANZATO</option>
                    </select>
                    <select id="filterCM" class="border border-gray-300 rounded-lg px-3 py-2 text-sm" onchange="applyFilters()">
                        <option value="">Tutti i CM</option>
                        <option value="nessuno">Nessuno</option>
                        <option value="SR">SR - Stefania Rocca</option>
                        <option value="OC">OC - Operatore Commerciale</option>
                        <option value="RP">RP - Roberto Poggi</option>
                    </select>
                    <select id="filterTemp" class="border border-gray-300 rounded-lg px-3 py-2 text-sm" onchange="applyFilters()">
                        <option value="">🌡️ Tutte le Temp.</option>
                        <option value="caldo">🔥 Caldo</option>
                        <option value="tiepido">🌡️ Tiepido</option>
                        <option value="freddo">❄️ Freddo</option>
                        <option value="nessuna">— Nessuna</option>
                    </select>
                    <select id="filterStato" class="border border-gray-300 rounded-lg px-3 py-2 text-sm" onchange="applyFilters()">
                        <option value="">Tutti gli Stati</option>
                        <option value="nuovo">🆕 Nuovo</option>
                        <option value="contattato">📞 Contattato</option>
                        <option value="interessato">✨ Interessato</option>
                        <option value="in_trattativa">💼 In Trattativa</option>
                        <option value="convertito">✅ Convertito</option>
                        <option value="perso">❌ Perso</option>
                        <option value="non_interessato">⛔ Non Interessato</option>
                        <option value="da_ricontattare">🔄 Da Ricontattare</option>
                        <option value="non_risponde">📵 Non Risponde</option>
                        <option value="numero_non_attivo">🚫 Numero Non Attivo</option>
                        <option value="inps">🏛️ INPS</option>
                        <option value="problemi_economici">💰 Problemi Economici</option>
                    </select>
                </div>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full table-fixed">
                    <thead>
                        <tr class="border-b-2 border-gray-200 text-left">
                            <th class="pb-3 text-xs font-semibold text-gray-600" style="width: 2%;">#</th>
                            <th class="pb-3 text-xs font-semibold text-gray-600" style="width: 12%;">Cliente</th>
                            <th class="pb-3 text-xs font-semibold text-gray-600" style="width: 13%;">Contatti</th>
                            <th class="pb-3 text-xs font-semibold text-gray-600" style="width: 8%;">Servizio</th>
                            <th class="pb-3 text-xs font-semibold text-gray-600" style="width: 6%;">Piano</th>
                            <th class="pb-3 text-xs font-semibold text-gray-600" style="width: 5%;">Prezzo</th>
                            <!-- Nascoste: Brochure e Manuale non servono per ora -->
                            <!-- <th class="pb-3 text-xs font-semibold text-gray-600 text-center" style="width: 4%;">📄</th> -->
                            <!-- <th class="pb-3 text-xs font-semibold text-gray-600 text-center" style="width: 4%;">📖</th> -->
                            <th class="pb-3 text-xs font-semibold text-gray-600" style="width: 7%;">Data</th>
                            <th class="pb-3 text-xs font-semibold text-gray-600" style="width: 5%;">CM</th>
                            <th class="pb-3 text-xs font-semibold text-gray-600" style="width: 5%;">Temp.</th>
                            <th class="pb-3 text-xs font-semibold text-gray-600" style="width: 9%;">Stato</th>
                            <th class="pb-3 text-xs font-semibold text-gray-600" style="width: 27%;">Azioni</th>
                            <th class="pb-3 text-xs font-semibold text-gray-600" style="width: 6%;">CRUD</th>
                        </tr>
                    </thead>
                    <tbody id="leadsTableBody">
                        <tr>
                            <td colspan="12" class="py-8 text-center text-gray-400">
                                <i class="fas fa-spinner fa-spin text-3xl mb-2"></i>
                                <p>Caricamento lead...</p>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>

    <script>
        // Helper function to escape HTML special characters
        function escapeHtml(text) {
            if (!text) return '';
            const map = {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#039;'
            };
            return String(text).replace(/[&<>"']/g, m => map[m]);
        }

        let allLeads = [];
        // ✅ FIX BUG 2: Mappa globale id→numero sequenziale (1=più vecchio, N=più recente)
        // Calcolata una volta al caricamento; usata da renderLeadsTable per numerazione corretta.
        let leadGlobalRank = new Map();

        // ─── Fetch interceptor globale: invia sempre session cookie alle API ──
        // Senza credentials:'include' il browser non manda il cookie di sessione
        // nelle richieste same-origin su Cloudflare Pages → middleware auth → 503.
        (function patchFetchCredentials() {
            const _origFetch = window.fetch.bind(window);
            window.fetch = function(input, init) {
                const url = (typeof input === 'string') ? input
                          : (input instanceof Request) ? input.url
                          : String(input);
                // Solo per le nostre API interne: aggiunge credentials:'include'
                if (url.startsWith('/api/') || url.startsWith(location.origin + '/api/')) {
                    init = Object.assign({}, init);
                    if (!init.credentials) init.credentials = 'include';
                }
                return _origFetch(input, init);
            };
        })();

        // ─── Persistenza filtri via localStorage ─────────────────────────────
        // Salva i filtri attivi ogni volta che cambiano
        function saveFilters() {
            const filters = {
                fonte:    document.getElementById('filterFonte')?.value || '',
                servizio: document.getElementById('filterServizio')?.value || '',
                piano:    document.getElementById('filterPiano')?.value || '',
                cm:       document.getElementById('filterCM')?.value || '',
                temp:     document.getElementById('filterTemp')?.value || '',
                stato:    document.getElementById('filterStato')?.value || '',
                cognome:  document.getElementById('searchCognome')?.value || ''
            };
            localStorage.setItem('leadsFilters', JSON.stringify(filters));
        }

        // Ripristina i filtri salvati all'avvio / dopo loadLeadsData
        function restoreFilters() {
            try {
                const saved = JSON.parse(localStorage.getItem('leadsFilters') || '{}');
                if (saved.fonte    !== undefined) { const el = document.getElementById('filterFonte');    if (el) el.value = saved.fonte; }
                if (saved.servizio !== undefined) { const el = document.getElementById('filterServizio'); if (el) el.value = saved.servizio; }
                if (saved.piano    !== undefined) { const el = document.getElementById('filterPiano');    if (el) el.value = saved.piano; }
                if (saved.cm       !== undefined) { const el = document.getElementById('filterCM');       if (el) el.value = saved.cm; }
                if (saved.temp     !== undefined) { const el = document.getElementById('filterTemp');     if (el) el.value = saved.temp; }
                if (saved.stato    !== undefined) { const el = document.getElementById('filterStato');    if (el) el.value = saved.stato; }
                if (saved.cognome  !== undefined) { const el = document.getElementById('searchCognome');  if (el) el.value = saved.cognome; }
            } catch(e) { /* ignora JSON malformato */ }
        }

        // Aggancia saveFilters a ogni cambiamento dei filtri
        document.addEventListener('DOMContentLoaded', () => {
            ['filterFonte','filterServizio','filterPiano','filterCM','filterTemp','filterStato'].forEach(id => {
                document.getElementById(id)?.addEventListener('change', saveFilters);
            });
            document.getElementById('searchCognome')?.addEventListener('input', saveFilters);
        });
        // ─────────────────────────────────────────────────────────────────────

        // Carica dati
        loadLeadsData();

        async function loadLeadsData() {
            try {
                // Carica statistiche
                const statsResponse = await fetch('/api/data/stats');
                const stats = await statsResponse.json();

                document.getElementById('totalLeads').textContent = stats.totalLeads || '0';
                document.getElementById('conversionRate').textContent = stats.conversionRate || '0%';
                document.getElementById('leadsToday').textContent = stats.leadsToday || '0';
                document.getElementById('totalValue').textContent = stats.totalValue ? ('\u20AC' + stats.totalValue) : '\u20AC0';
                document.getElementById('leadsGrowth').textContent = stats.leadsGrowth || '+0%';

                // Carica lead
                // ✅ Aggiungi timestamp per evitare cache del browser
                const cacheBuster = Date.now();
                const leadsResponse = await fetch(\`/api/leads?limit=9999&_=\${cacheBuster}\`);  // ✅ FIX: limite alto per caricare tutti i leads
                const leadsData = await leadsResponse.json();
                allLeads = leadsData.leads || [];

                // ✅ FIX BUG 2 (rev2): rango globale dall'ordine dell'API (fonte di verità)
                // L'API restituisce i lead già ordinati DESC per COALESCE(created_at, timestamp).
                // Index 0 = lead più recente = rango N; index N-1 = lead più vecchio = rango 1.
                // NON usiamo un sort JS perché può divergere dall'ordine SQL (es. timestamp Unix
                // vs stringa ISO, lead con created_at NULL che cadono in posizioni diverse).
                leadGlobalRank = new Map();
                const totalFromApi = leadsData.total || allLeads.length;
                allLeads.forEach((l, i) => leadGlobalRank.set(l.id, totalFromApi - i));
                
                // ✅ Popola filtro Fonte unificato: canali eCura + altre fonti dal DB
                try {
                    const fonteSelect = document.getElementById('filterFonte');
                    // Sezione 1: canali eCura (META/GOOGLE/DIRETTO/ALTRO) da canale_acquisizione
                    const canaleIcons = {
                        'META':    '📘 eCura — Meta (FB/IG)',
                        'GOOGLE':  '🔍 eCura — Google',
                        'DIRETTO': '🔗 eCura — Diretto',
                        'ALTRO':   '📎 eCura — Altro'
                    };
                    const canaliOrdinati = ['META', 'GOOGLE', 'DIRETTO', 'ALTRO'];
                    fonteSelect.innerHTML = '<option value="">Tutte le Fonti</option>';
                    // Sezione 1: Form eCura (tutti i canali)
                    fonteSelect.innerHTML += '<option value="__ECURA_ALL__">— Form eCura (tutti i canali) —</option>';
                    canaliOrdinati.forEach(canale => {
                        const option = document.createElement('option');
                        option.value = '__CANALE__' + canale;
                        option.textContent = canaleIcons[canale] || canale;
                        fonteSelect.appendChild(option);
                    });
                    // Opzione: lead eCura senza canale_acquisizione (Non tracciati)
                    fonteSelect.innerHTML += '<option value="__ECURA_NO_CANALE__">❓ eCura — Non tracciati (senza canale)</option>';
                    // Sezione 2: Landing proprietaria eCura
                    fonteSelect.innerHTML += '<option disabled>──────────────</option>';
                    fonteSelect.innerHTML += '<option value="__LANDING_ALL__">🏠 eCura — Landing (tutti i canali)</option>';
                    canaliOrdinati.forEach(canale => {
                        const option = document.createElement('option');
                        option.value = '__LANDING__' + canale;
                        option.textContent = '    ' + canaleIcons[canale].replace('eCura —', 'Landing —');
                        fonteSelect.appendChild(option);
                    });
                    // Sezione 3: altre fonti raw dal DB (non-eCura)
                    const fontiRaw = [...new Set(allLeads
                        .map(l => l.fonte || '')
                        .filter(f => f && f !== 'Form eCura' && !f.startsWith('Form eCura_'))
                    )].sort();
                    if (fontiRaw.length > 0) {
                        fonteSelect.innerHTML += '<option disabled>──────────────</option>';
                        fontiRaw.forEach(fonte => {
                            const option = document.createElement('option');
                            option.value = '__FONTE__' + fonte;
                            option.textContent = fonte;
                            fonteSelect.appendChild(option);
                        });
                    }
                    // Sezione 4: lead senza fonte né canale (NULL/empty in entrambi)
                    const hasSenzaFonte = allLeads.some(l => !l.fonte && !l.canale_acquisizione);
                    if (hasSenzaFonte) {
                        fonteSelect.innerHTML += '<option disabled>──────────────</option>';
                        fonteSelect.innerHTML += '<option value="__NO_FONTE__">❓ Senza fonte (non tracciati)</option>';
                    }
                    console.log('✅ Filtro Fonte unificato popolato:', canaliOrdinati.length, 'canali +', fontiRaw.length, 'fonti');
                } catch (error) {
                    console.error('⚠️ Errore popolamento filtro fonte:', error);
                }
                
                // ✅ USA IL TOTALE REALE DAL SERVER (non allLeads.length)
                const totalLeads = leadsData.total || allLeads.length;
                
                // Calcola revenue totale SOLO dai contratti FIRMATI
                const contrattiResponse = await fetch('/api/contratti');
                const contrattiData = await contrattiResponse.json();
                const contratti = contrattiData.contracts || contrattiData.contratti || contrattiData.data || [];
                
                // TASK #1-2 FIX: Filtra solo contratti SIGNED o ACTIVE
                const contrattiFirmati = contratti.filter(c => 
                    c.status === 'SIGNED' || 
                    c.status === 'ACTIVE' || 
                    c.status === 'signed' || 
                    c.status === 'active'
                );
                
                // Calcola il tasso di conversione: contratti firmati / total leads
                const converted = contrattiFirmati.length;
                const conversionRate = totalLeads > 0 ? ((converted / totalLeads) * 100).toFixed(1) + '%' : '0%';
                
                // Calcola revenue totale SOLO dai contratti firmati
                let totalValue = 0;
                contrattiFirmati.forEach(c => {
                    if (c.prezzo_totale) totalValue += parseFloat(c.prezzo_totale);
                });
                const today = new Date().toISOString().split('T')[0];
                const leadsToday = allLeads.filter(l => l.created_at && l.created_at.startsWith(today)).length;
                
                // Update KPIs
                document.getElementById('totalLeads').textContent = totalLeads;
                document.getElementById('conversionRate').textContent = conversionRate;
                document.getElementById('leadsToday').textContent = leadsToday;
                document.getElementById('totalValue').textContent = '\u20AC' + totalValue;
                document.getElementById('leadsGrowth').textContent = '+0%'; // TODO

                // Aggiorna grafici
                updateServicesBreakdown(allLeads);
                updatePlansBreakdown(allLeads);

                // Carica statistiche canale eCura Form (Meta / Google / Altro) — box numerici
                loadLeadsEcuraChannelStats();
                // Aggiorna barre canali (stessa API channel-stats → numeri identici ai box)
                updateChannelsBreakdown(allLeads);

                // Popola tabella — ripristina filtri salvati e riapplica
                // Fix: dopo ogni azione (email/WhatsApp/cambio stato) i filtri CM/Stato vengono mantenuti
                restoreFilters();
                applyFilters();

            } catch (error) {
                console.error('Errore caricamento leads:', error);
                document.getElementById('leadsTableBody').innerHTML = \`
                    <tr>
                        <td colspan="9" class="py-8 text-center text-red-500">
                            <i class="fas fa-exclamation-triangle text-3xl mb-2"></i>
                            <p>Errore nel caricamento dei lead</p>
                        </td>
                    </tr>
                \`;
            } finally {
                isLoadingLeads = false; // ✅ FIX: sblocca guard in ogni caso (evita loop infinito)
            }
        }

        function updateServicesBreakdown(leads) {
            const services = {};
            
            // Conta i servizi effettivi dai lead
            leads.forEach(l => {
                // PRIORITY: servizio > tipoServizio > default
                let service = l.servizio || l.tipoServizio || 'eCura PRO';
                
                // Normalizza i nomi dei servizi per consistenza
                service = service.trim();
                
                // Normalizza varianti del nome
                // IMPORTANTE: L'ordine è importante! Controlla "premium" prima di "pro"
                if (service.toLowerCase().includes('family')) {
                    service = 'eCura FAMILY';
                } else if (service.toLowerCase().includes('premium')) {
                    service = 'eCura PREMIUM';
                } else if (service.toLowerCase().includes('pro')) {
                    service = 'eCura PRO';
                }
                
                services[service] = (services[service] || 0) + 1;
            });
            
            // Debug: mostra servizi rilevati
            console.log('📊 Servizi rilevati:', services);
            
            const total = leads.length || 1;
            const colors = {
                'eCura FAMILY': 'bg-green-500',
                'eCura PRO': 'bg-purple-500',
                'eCura PREMIUM': 'bg-blue-500'
            };

            const html = Object.entries(services)
                .sort(([,a], [,b]) => b - a) // Ordina per count decrescente
                .map(([service, count]) => {
                    const percentage = Math.round((count / total) * 100);
                    const color = colors[service] || 'bg-gray-500';
                    return \`
                        <div>
                            <div class="flex items-center justify-between mb-1">
                                <span class="text-sm font-medium">\${service}</span>
                                <span class="text-sm font-bold">\${count} (\${percentage}%)</span>
                            </div>
                            <div class="w-full bg-gray-200 rounded-full h-2">
                                <div class="\${color} h-2 rounded-full" style="width: \${percentage}%"></div>
                            </div>
                        </div>
                    \`;
                }).join('');

            document.getElementById('servicesBreakdown').innerHTML = html || '<p class="text-gray-400 text-sm">Nessun servizio disponibile</p>';
        }

        function updatePlansBreakdown(leads) {
            const counts = { 'BASE': 0, 'AVANZATO': 0 };
            leads.forEach(l => {
                // PRIORITY: piano > note > default BASE
                // NOTA: tipoServizio contiene il SERVIZIO (es. "eCura PRO"), NON il piano!
                let plan = 'BASE'; // default
                
                if (l.piano) {
                    // Nuovo campo piano (dopo migration 0006)
                    plan = l.piano.toUpperCase() === 'AVANZATO' ? 'AVANZATO' : 'BASE';
                } else if (l.note) {
                    // Fallback: cerca nelle note
                    plan = l.note.includes('Piano: AVANZATO') || l.note.includes('AVANZATO') ? 'AVANZATO' : 'BASE';
                }
                
                counts[plan]++;
            });

            const total = leads.length || 1;
            const colors = { 'BASE': 'bg-blue-500', 'AVANZATO': 'bg-purple-500' };

            const html = Object.entries(counts).map(([plan, count]) => {
                const percentage = Math.round((count / total) * 100);
                return \`
                    <div>
                        <div class="flex items-center justify-between mb-1">
                            <span class="text-sm font-medium">\${plan}</span>
                            <span class="text-sm font-bold">\${count} (\${percentage}%)</span>
                        </div>
                        <div class="w-full bg-gray-200 rounded-full h-2">
                            <div class="\${colors[plan]} h-2 rounded-full" style="width: \${percentage}%"></div>
                        </div>
                    </div>
                \`;
            }).join('');

            document.getElementById('plansBreakdown').innerHTML = html;
        }

        async function updateChannelsBreakdown(leads) {
            console.log('🔍 updateChannelsBreakdown — usa API channel-stats per i canali eCura');

            const fonteColors = {
                'Sito www.eCura.it':           'bg-cyan-500',
                'Privati IRBEMA':              'bg-blue-500',
                'eCura — Meta (FB/IG)':        'bg-indigo-500',
                'eCura — Google':              'bg-red-500',
                'eCura — Diretto':             'bg-green-500',
                'eCura — Altro':               'bg-yellow-500',
                'eCura — Non tracciato':       'bg-gray-400',
                'eCura — Landing':             'bg-emerald-500',
                'eCura — Landing (Meta)':      'bg-emerald-600',
                'eCura — Landing (Google)':    'bg-emerald-400',
                'eCura — Landing (Diretto)':   'bg-teal-500',
                'eCura — Landing (Altro)':     'bg-teal-400',
                'Form eCura':                  'bg-blue-400',
                'Form eCura — Landing Page':   'bg-emerald-500',
                'Form eCura x Test':           'bg-yellow-300',
                'B2B IRBEMA':                  'bg-purple-500',
                'Sito web Medica GB':          'bg-pink-500',
                'NETWORKING':                  'bg-teal-500',
                'Form Contattaci':             'bg-orange-400'
            };

            // Passo 1: canali eCura dall'API (stessa sorgente dei box → numeri identici)
            const sources = {};
            let discountByCanale = {};
            try {
                const res = await fetch('/api/leads/channel-stats');
                const data = await res.json();
                if (data.success) {
                    if (data.meta    > 0) sources['eCura — Meta (FB/IG)'] = data.meta;
                    if (data.google  > 0) sources['eCura — Google']       = data.google;
                    if (data.diretto > 0) sources['eCura — Diretto']      = data.diretto;
                    if (data.altro   > 0) sources['eCura — Altro']        = data.altro;
                    if (data.nonTracciato > 0) sources['eCura — Non tracciato'] = data.nonTracciato;
                    // Landing proprietaria ecura.it — dettagliata per canale se disponibile
                    const l = data.landing || {};
                    if (l.total > 0) {
                        if (l.meta    > 0) sources['eCura — Landing (Meta)']    = l.meta;
                        if (l.google  > 0) sources['eCura — Landing (Google)']  = l.google;
                        if (l.diretto > 0) sources['eCura — Landing (Diretto)'] = l.diretto;
                        if (l.altro   > 0) sources['eCura — Landing (Altro)']   = l.altro;
                        if (l.nonTracciato > 0) sources['eCura — Landing'] = l.nonTracciato;
                    }
                    discountByCanale = data.discountByCanale || {};
                }
            } catch (e) {
                console.warn('⚠️ updateChannelsBreakdown: impossibile caricare channel-stats', e);
            }

            // ✅ FIX BUG 3: data di separazione "Form eCura" vs "Form eCura — Landing Page"
            // Fino al 28/7/2026 → "Form eCura" (vecchio form gestione Nur)
            // Dal 29/7/2026 in poi → "Form eCura — Landing Page" (nuova landing eCura)
            const LANDING_CUTOFF = '2026-07-29'; // data di attivazione nuova landing

            // Passo 2a: conta i lead "Form eCura" separati per data dalla tabella allLeads
            // (sostituisce il conteggio flat dell'API per questa distinzione)
            let formEcuraBefore = 0;  // ≤ 28/7/2026
            let formEcuraAfter  = 0;  // ≥ 29/7/2026
            (leads || []).forEach(l => {
                const fonteDB = l.fonte || '';
                const isEcuraForm = fonteDB === 'Form eCura' || fonteDB.startsWith('Form eCura_');
                if (!isEcuraForm) return;
                // Esclude lead già categorizzati come landing proprietaria (dettaglio_fonte)
                if ((l.dettaglio_fonte || '') === 'ecura_landing') return;
                const leadDate = (l.created_at || l.timestamp || '').substring(0, 10); // YYYY-MM-DD
                if (leadDate >= LANDING_CUTOFF) {
                    formEcuraAfter++;
                } else {
                    formEcuraBefore++;
                }
            });
            // Aggiorna (o crea) le voci nella mappa sources con i valori separati per data
            // NOTA: rimuoviamo la voce generica "Form eCura" aggregata dall'API (se presente)
            // perché la sostituiamo con le due voci distinte basate sulla data.
            delete sources['Form eCura'];
            if (formEcuraBefore > 0) sources['Form eCura']                  = formEcuraBefore;
            if (formEcuraAfter  > 0) sources['Form eCura — Landing Page']   = formEcuraAfter;

            // Passo 2b: fonti non-eCura da allLeads (IRBEMA, B2B, Test, ecc.)
            // I lead landing (dettaglio_fonte='ecura_landing') sono già contati sopra → saltiamo
            (leads || []).forEach(l => {
                const fonteDB = l.fonte || '';
                if (fonteDB === 'Form eCura' || fonteDB.startsWith('Form eCura_')) return;
                if ((l.dettaglio_fonte || '') === 'ecura_landing') return; // già nei box Landing
                const etichetta = fonteDB || 'Non specificato';
                sources[etichetta] = (sources[etichetta] || 0) + 1;
            });

            console.log('📊 Canali rilevati (API + allLeads):', sources);

            const total = Object.values(sources).reduce((a, b) => a + b, 0) || 1;

            const html = Object.entries(sources)
                .sort(([,a], [,b]) => b - a)
                .map(([fonte, count]) => {
                    const percentage = Math.round((count / total) * 100);
                    const color = fonteColors[fonte] || 'bg-gray-500';
                    return \`
                        <div>
                            <div class="flex items-center justify-between mb-1">
                                <span class="text-sm font-medium">\${fonte}</span>
                                <span class="text-sm font-bold">\${count} (\${percentage}%)</span>
                            </div>
                            <div class="w-full bg-gray-200 rounded-full h-2">
                                <div class="\${color} h-2 rounded-full" style="width: \${percentage}%"></div>
                            </div>
                        </div>
                    \`;
                }).join('');

            const el = document.getElementById('channelsBreakdown');
            if (el) el.innerHTML = html || '<p class="text-gray-400 text-sm">Nessuna fonte disponibile</p>';
        }

        async function loadLeadsEcuraChannelStats() {
            try {
                const res = await fetch('/api/leads/channel-stats');
                const data = await res.json();
                if (!data.success) return;

                const { totalEcura, meta, google, diretto, altro, nonTracciato,
                        discountByCanale = {}, discountGlobal = {}, discountByCode = [] } = data;

                // ── 6 box canale con badge sconto ──────────────────────────
                const canaleMap = [
                    { label: 'Totale Form eCura',  value: totalEcura,   colorBg: '#EFF6FF', colorBorder: '#93C5FD', colorText: '#1D4ED8', icon: 'fa-file-alt' },
                    { label: 'Meta (FB/IG Ads)',   value: meta,         colorBg: '#EEF2FF', colorBorder: '#A5B4FC', colorText: '#4338CA', icon: 'fa-hashtag' },
                    { label: 'Google',             value: google,       colorBg: '#FEF2F2', colorBorder: '#FCA5A5', colorText: '#B91C1C', icon: 'fa-search' },
                    { label: 'Diretto',            value: diretto,      colorBg: '#F0FDF4', colorBorder: '#86EFAC', colorText: '#15803D', icon: 'fa-mouse-pointer' },
                    { label: 'Altro',              value: altro,        colorBg: '#FEFCE8', colorBorder: '#FDE68A', colorText: '#92400E', icon: 'fa-share-alt' },
                    { label: 'Non tracciato',      value: nonTracciato, colorBg: '#F9FAFB', colorBorder: '#D1D5DB', colorText: '#6B7280', icon: 'fa-minus-circle' },
                ];

                const html = canaleMap.map(b => \`
                    <div style="background:\${b.colorBg};border:2px solid \${b.colorBorder};color:\${b.colorText}"
                         class="flex flex-col items-center justify-center rounded-lg p-4 text-center">
                        <i class="fas \${b.icon} text-2xl mb-2 opacity-70"></i>
                        <span class="text-3xl font-extrabold">\${b.value}</span>
                        <span class="text-xs font-semibold mt-1">\${b.label}</span>
                    </div>
                \`).join('');

                const grid = document.getElementById('leadsEcuraChannelGrid');
                if (grid) {
                    grid.className = 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4';
                    grid.innerHTML = html;
                }

                // ── KPI globali sconto ─────────────────────────────────────
                const kpiGrid = document.getElementById('discountKpiGrid');
                if (kpiGrid) {
                    const totScontati = discountGlobal.leads || 0;
                    const totRisp     = (discountGlobal.risparmio || 0).toFixed(2);
                    const pctMedia    = (discountGlobal.pct_media || 0).toFixed(1);
                    kpiGrid.className = 'grid grid-cols-3 gap-4 mb-6';
                    kpiGrid.innerHTML = \`
                        <div style="background:#FFF7ED;border:2px solid #FED7AA;border-radius:12px;padding:16px;text-align:center;">
                            <div style="font-size:28px;font-weight:800;color:#c2410c;">\${totScontati}</div>
                            <div style="font-size:12px;font-weight:600;color:#9a3412;margin-top:4px;">Lead con sconto applicato</div>
                        </div>
                        <div style="background:#ECFDF5;border:2px solid #6EE7B7;border-radius:12px;padding:16px;text-align:center;">
                            <div style="font-size:28px;font-weight:800;color:#065f46;">€\${totRisp}</div>
                            <div style="font-size:12px;font-weight:600;color:#064e3b;margin-top:4px;">Totale risparmio concesso</div>
                        </div>
                        <div style="background:#EFF6FF;border:2px solid #93C5FD;border-radius:12px;padding:16px;text-align:center;">
                            <div style="font-size:28px;font-weight:800;color:#1d4ed8;">\${pctMedia}%</div>
                            <div style="font-size:12px;font-weight:600;color:#1e40af;margin-top:4px;">Sconto % medio applicato</div>
                        </div>
                    \`;
                }

                // ── Tabella per codice ─────────────────────────────────────
                const codeTableEl = document.getElementById('discountByCodeTable');
                if (codeTableEl) {
                    if (!discountByCode.length) {
                        codeTableEl.innerHTML = \`
                            <div style="padding:20px;text-align:center;color:#9ca3af;font-size:13px;">
                                <i class="fas fa-tag mr-2"></i>
                                Nessun codice sconto nel sistema — aggiungili dalla Dashboard principale → sezione "Codici Sconto"
                            </div>\`;
                    } else {
                        // Colori badge sorgente codice
                        const sorgenteBadge = (s) => ({
                            'CANALE':    '<span style="background:#dbeafe;color:#1e40af;padding:2px 8px;border-radius:9999px;font-size:11px;font-weight:600;">📡 CANALE</span>',
                            'FORM':      '<span style="background:#dcfce7;color:#166534;padding:2px 8px;border-radius:9999px;font-size:11px;font-weight:600;">📋 FORM</span>',
                            'MANUALE':   '<span style="background:#fef3c7;color:#92400e;padding:2px 8px;border-radius:9999px;font-size:11px;font-weight:600;">✏️ MANUALE</span>',
                            'PROMOZIONE':'<span style="background:#fce7f3;color:#9d174d;padding:2px 8px;border-radius:9999px;font-size:11px;font-weight:600;">🎁 PROMO</span>',
                        }[s] || \`<span style="background:#f3f4f6;color:#374151;padding:2px 8px;border-radius:9999px;font-size:11px;">\${s||'—'}</span>\`);

                        // Calcola totali per riga totale
                        const totLeads    = discountByCode.reduce((s, r) => s + (Number(r.leads)||0), 0);
                        const totRisp     = discountByCode.reduce((s, r) => s + (Number(r.risparmio)||0), 0);
                        const codiciUsati = discountByCode.filter(r => (Number(r.leads)||0) > 0).length;

                        const righe = discountByCode.map(dc => {
                            const nLeads    = Number(dc.leads)    || 0;
                            const nRisp     = Number(dc.risparmio)|| 0;
                            const nPct      = Number(dc.pct_media)|| 0;
                            const valNom    = dc.tipo === 'PERCENTUALE'
                                ? \`\${dc.valore_nominale}%\`
                                : \`€\${Number(dc.valore_nominale||0).toFixed(2)}\`;
                            const attivoTag = dc.attivo
                                ? '<span style="background:#dcfce7;color:#166534;padding:1px 6px;border-radius:9999px;font-size:10px;font-weight:700;">✓ attivo</span>'
                                : '<span style="background:#fee2e2;color:#991b1b;padding:1px 6px;border-radius:9999px;font-size:10px;font-weight:700;">✗ inattivo</span>';
                            const rowBg = nLeads > 0 ? '' : 'background:#fafafa;';
                            return \`<tr style="\${rowBg}border-bottom:1px solid #f3f4f6;" onmouseover="this.style.background='#fff7ed'" onmouseout="this.style.background='\${nLeads>0?'':'#fafafa'}'">
                                <td style="padding:10px 12px;font-weight:700;color:#c2410c;font-family:monospace;font-size:13px;">\${dc.codice}</td>
                                <td style="padding:10px 12px;font-size:12px;color:#6b7280;">\${dc.descrizione||'—'}</td>
                                <td style="padding:10px 12px;text-align:center;">\${sorgenteBadge(dc.sorgente_codice)}</td>
                                <td style="padding:10px 12px;text-align:center;font-size:12px;color:#374151;">\${dc.tipo||'—'} &nbsp;<strong>\${valNom}</strong></td>
                                <td style="padding:10px 12px;text-align:center;">
                                    \${nLeads > 0
                                        ? '<span style="background:#fff7ed;border:1px solid #fed7aa;color:#c2410c;padding:3px 10px;border-radius:9999px;font-weight:700;font-size:13px;">' + nLeads + '</span>'
                                        : '<span style="color:#d1d5db;font-size:12px;">0</span>'
                                    }
                                </td>
                                <td style="padding:10px 12px;text-align:center;font-weight:600;color:\${nRisp>0?'#065f46':'#9ca3af'};font-size:13px;">
                                    \${nRisp > 0 ? '€' + nRisp.toFixed(2) : '<span style="color:#d1d5db;">—</span>'}
                                </td>
                                <td style="padding:10px 12px;text-align:center;font-size:13px;color:\${nPct>0?'#1d4ed8':'#9ca3af'};">
                                    \${nPct > 0 ? nPct.toFixed(1)+'%' : '<span style="color:#d1d5db;">—</span>'}
                                </td>
                                <td style="padding:10px 12px;text-align:center;">\${attivoTag}</td>
                            </tr>\`;
                        }).join('');

                        // Riga totale
                        const rigaTotale = \`
                            <tr style="background:#f8fafc;border-top:2px solid #e2e8f0;">
                                <td colspan="4" style="padding:10px 12px;font-weight:700;color:#374151;font-size:13px;">
                                    📊 TOTALE — \${discountByCode.length} codici (\${codiciUsati} con utilizzi)
                                </td>
                                <td style="padding:10px 12px;text-align:center;">
                                    <span style="background:#fff7ed;border:1px solid #fed7aa;color:#c2410c;padding:3px 10px;border-radius:9999px;font-weight:800;font-size:14px;">\${totLeads}</span>
                                </td>
                                <td style="padding:10px 12px;text-align:center;font-weight:800;color:#065f46;font-size:14px;">€\${totRisp.toFixed(2)}</td>
                                <td style="padding:10px 12px;text-align:center;color:#6b7280;font-size:12px;">
                                    \${totLeads > 0 ? (totRisp / totLeads).toFixed(2) + ' €/lead medio' : '—'}
                                </td>
                                <td></td>
                            </tr>\`;

                        codeTableEl.innerHTML = \`
                            <table style="width:100%;border-collapse:collapse;font-size:13px;">
                                <thead>
                                    <tr style="background:#f9fafb;border-bottom:2px solid #e5e7eb;">
                                        <th style="padding:8px 12px;text-align:left;font-size:11px;font-weight:700;color:#6b7280;text-transform:uppercase;letter-spacing:.05em;">Codice</th>
                                        <th style="padding:8px 12px;text-align:left;font-size:11px;font-weight:700;color:#6b7280;text-transform:uppercase;letter-spacing:.05em;">Descrizione</th>
                                        <th style="padding:8px 12px;text-align:center;font-size:11px;font-weight:700;color:#6b7280;text-transform:uppercase;letter-spacing:.05em;">Sorgente</th>
                                        <th style="padding:8px 12px;text-align:center;font-size:11px;font-weight:700;color:#6b7280;text-transform:uppercase;letter-spacing:.05em;">Tipo · Valore</th>
                                        <th style="padding:8px 12px;text-align:center;font-size:11px;font-weight:700;color:#6b7280;text-transform:uppercase;letter-spacing:.05em;">Lead scontati</th>
                                        <th style="padding:8px 12px;text-align:center;font-size:11px;font-weight:700;color:#6b7280;text-transform:uppercase;letter-spacing:.05em;">Risparmio €</th>
                                        <th style="padding:8px 12px;text-align:center;font-size:11px;font-weight:700;color:#6b7280;text-transform:uppercase;letter-spacing:.05em;">% media</th>
                                        <th style="padding:8px 12px;text-align:center;font-size:11px;font-weight:700;color:#6b7280;text-transform:uppercase;letter-spacing:.05em;">Stato</th>
                                    </tr>
                                </thead>
                                <tbody>\${righe}</tbody>
                                <tfoot>\${rigaTotale}</tfoot>
                            </table>
                        \`;
                    }
                }

                const upd = document.getElementById('leadsEcuraChannelUpdated');
                if (upd) upd.textContent = 'Aggiornato: ' + new Date().toLocaleTimeString('it-IT');
                const updDisc = document.getElementById('discountStatsUpdated');
                if (updDisc) updDisc.textContent = 'Aggiornato: ' + new Date().toLocaleTimeString('it-IT');
            } catch (err) {
                console.warn('⚠️ loadLeadsEcuraChannelStats error:', err);
            }
        }

        // ✅ Esponi globalmente per auto-import script e trigger esterni
        window.loadLeadsEcuraChannelStats = loadLeadsEcuraChannelStats;

        async function leadssSyncEcuraChannels() {
            const btn = document.getElementById('btnLeadsSyncChannels');
            if (btn) { btn.classList.add('opacity-50', 'cursor-wait'); btn.setAttribute('disabled', 'true'); }
            try {
                // Ricarica statistiche canali e grafico fonti
                await loadLeadsEcuraChannelStats();
                await updateChannelsBreakdown(window.allLeadsData || allLeads);
                console.log('✅ Canali eCura sincronizzati');
            } catch (e) {
                console.error('❌ Errore sync canali:', e);
            } finally {
                if (btn) { btn.classList.remove('opacity-50', 'cursor-wait'); btn.removeAttribute('disabled'); }
            }
        }
        window.leadssSyncEcuraChannels = leadssSyncEcuraChannels;

        function renderLeadsTable(leads) {
            console.log('🔧 renderLeadsTable v2026-02-14-01:30 - SORT DESC + cache-buster');
            const tbody = document.getElementById('leadsTableBody');
            
            if (leads.length === 0) {
                tbody.innerHTML = \`
                    <tr>
                        <td colspan="13" class="py-8 text-center text-gray-400">Nessun lead trovato</td>
                    </tr>
                \`;
                return;
            }

            // ✅ Ordine già corretto dall'API (DESC COALESCE(created_at, timestamp)).
            // NON re-sortare in JS: causerebbe divergenze con l'ordine SQL e rank errati.
            // Il rank di ogni lead è già in leadGlobalRank (calcolato dall'ordine API).
            const sortedLeads = leads; // mantieni l'ordine ricevuto (già DESC dal server)

            tbody.innerHTML = sortedLeads.map((lead, index) => {
                // PRIORITY: piano > note > default BASE
                // NOTA: tipoServizio contiene il SERVIZIO, NON il piano!
                let piano = 'BASE';
                if (lead.piano) {
                    piano = lead.piano.toUpperCase() === 'AVANZATO' ? 'AVANZATO' : 'BASE';
                } else if (lead.note && lead.note.includes('Piano: AVANZATO')) {
                    piano = 'AVANZATO';
                }
                
                // ✅ USA PREZZO DAL DATABASE (IVA esclusa)
                const prezzo = lead.prezzo_anno || 0;
                const date = new Date(lead.created_at).toLocaleDateString('it-IT');
                // Usa il campo vuoleContratto dal lead
                const hasContract = lead.vuoleContratto === 'Si' || lead.vuoleContratto === true;
                
                // Mostra servizio così com'è dal DB (già con "eCura" se presente)
                const servizio = lead.servizio || lead.tipoServizio || 'eCura PRO';

                // ─── SCONTO ────────────────────────────────────────────────
                const hasSconto = lead.codice_sconto && (lead.sconto_percentuale > 0 || lead.sconto_fisso > 0);
                const prezzoScontato = lead.prezzo_scontato;
                const scontoPerc = lead.sconto_percentuale || 0;
                const scontoFisso = lead.sconto_fisso || 0;
                const scontoLabel = scontoPerc > 0
                    ? \`-\${scontoPerc}%\`
                    : (scontoFisso > 0 ? \`-€\${scontoFisso}\` : '');

                // ─── RATEIZZAZIONE ─────────────────────────────────────────
                const isRateizzato  = Boolean(lead.rateizzazione_attiva);
                const isSaldato     = Boolean(lead.rateizzazione_saldo);
                const hasRiserva    = Boolean(lead.riserva_dominio);
                const rateBadge     = isRateizzato
                    ? (isSaldato
                        ? \`<span style="display:inline-block;margin-top:3px;font-size:10px;background:#dcfce7;color:#166534;padding:1px 5px;border-radius:9999px;font-weight:600;">✅ Saldato</span>\`
                        : \`<span style="display:inline-block;margin-top:3px;font-size:10px;background:#fef3c7;color:#92400e;padding:1px 5px;border-radius:9999px;font-weight:600;">📅 Rateizzato\${hasRiserva ? ' 🔒' : ''}</span>\`)
                    : '';

                const prezzoCellHtml = hasSconto
                    ? \`<div class="line-through text-gray-400 text-xs">€\${prezzo}</div>
                       <div class="font-bold text-orange-600">€\${prezzoScontato}</div>
                       <span class="px-1 py-0.5 bg-orange-100 text-orange-700 text-xs rounded font-semibold">\${scontoLabel} \${escapeHtml(lead.codice_sconto || '')}</span>\${rateBadge}\`
                    : \`<span class="font-bold text-green-600">€\${prezzo}</span>\${rateBadge}\`;
                
                return \`
                    <tr class="border-b border-gray-100 hover:bg-gray-50" title="ID: \${escapeHtml(lead.id)}">
                        <td class="py-2 text-xs text-gray-600 font-medium">\${leadGlobalRank.get(lead.id) ?? (leads.length - index)}</td>
                        <td class="py-2 text-xs truncate" title="\${(lead.nomeRichiedente && lead.cognomeRichiedente) ? escapeHtml(lead.nomeRichiedente + ' ' + lead.cognomeRichiedente) : escapeHtml(lead.email || '')}">
                            <div class="font-medium truncate">\${(lead.nomeRichiedente && lead.cognomeRichiedente) ? escapeHtml(lead.nomeRichiedente + ' ' + lead.cognomeRichiedente) : escapeHtml(lead.email || 'N/A')}</div>
                        </td>
                        <td class="py-2 text-xs overflow-hidden">
                            <div class="text-xs text-gray-600 truncate" title="\${escapeHtml(lead.email || '')}">
                                <i class="fas fa-envelope text-gray-400 mr-1"></i>\${escapeHtml(lead.email || '') || '-'}
                            </div>
                            <div class="text-xs text-gray-600 mt-1 truncate">
                                <i class="fas fa-phone text-gray-400 mr-1"></i><a href="tel:\${escapeHtml(lead.telefono || '')}" class="hover:text-blue-600 hover:underline">\${escapeHtml(lead.telefono || '') || '-'}</a>
                            </div>
                        </td>
                        <td class="py-2 text-xs">
                            <span class="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded font-medium">
                                \${servizio}
                            </span>
                        </td>
                        <td class="py-2 text-xs">
                            <span class="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded font-medium">
                                \${piano}
                            </span>
                        </td>
                        <td class="py-2 text-xs">\${prezzoCellHtml}</td>
                        <!-- Nascoste: celle Contratto e Brochure -->
                        <!-- <td class="py-2 text-center text-xs">
                            <i class="fas fa-\${hasContract ? 'check-circle text-green-500' : 'times-circle text-gray-300'}"></i>
                        </td>
                        <td class="py-2 text-center text-xs">
                            <i class="fas fa-\${lead.vuoleBrochure === 'Si' ? 'check-circle text-green-500' : 'times-circle text-gray-300'}"></i>
                        </td> -->
                        <td class="py-2 text-xs text-gray-500">\${date}</td>
                        <td class="py-2 text-xs">
                            <select 
                                data-lead-id="\${lead.id}"
                                class="cm-select text-xs px-1 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 focus:border-purple-500 \${lead.cm ? 'bg-blue-50 font-medium' : 'bg-white'}"
                                style="min-width: 80px;">
                                <option value="" \${!lead.cm ? 'selected' : ''}>nessuno</option>
                                <option value="SR" \${lead.cm === 'SR' ? 'selected' : ''}>SR</option>
                                <option value="OC" \${lead.cm === 'OC' ? 'selected' : ''}>OC</option>
                                <option value="RP" \${lead.cm === 'RP' ? 'selected' : ''}>RP</option>
                            </select>
                        </td>
                        <td class="py-2 text-xs">
                            <select
                                data-lead-id="\${lead.id}"
                                class="temp-select text-xs px-1 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-orange-400 \${lead.temperatura === 'caldo' ? 'bg-red-50 font-bold' : lead.temperatura === 'tiepido' ? 'bg-yellow-50 font-medium' : lead.temperatura === 'freddo' ? 'bg-blue-50' : 'bg-white'}"
                                style="min-width: 72px;">
                                <option value="" \${!lead.temperatura ? 'selected' : ''}>—</option>
                                <option value="caldo"   \${lead.temperatura === 'caldo'   ? 'selected' : ''}>🔥 Caldo</option>
                                <option value="tiepido" \${lead.temperatura === 'tiepido' ? 'selected' : ''}>🌡️ Tiepido</option>
                                <option value="freddo"  \${lead.temperatura === 'freddo'  ? 'selected' : ''}>❄️ Freddo</option>
                            </select>

                        </td>
                        <td class="py-3 text-sm">
                            <select 
                                data-lead-id="\${lead.id}"
                                class="status-select text-xs px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 font-medium"
                                style="min-width: 110px;">
                                <option value="" \${!lead.stato ? 'selected' : ''}>Nessuno</option>
                                <option value="nuovo" \${lead.stato === 'nuovo' ? 'selected' : ''} class="bg-blue-50">🆕 Nuovo</option>
                                <option value="contattato" \${lead.stato === 'contattato' ? 'selected' : ''} class="bg-yellow-50">📞 Contattato</option>
                                <option value="interessato" \${lead.stato === 'interessato' ? 'selected' : ''} class="bg-green-50">✨ Interessato</option>
                                <option value="in_trattativa" \${lead.stato === 'in_trattativa' ? 'selected' : ''} class="bg-indigo-50">💼 In Trattativa</option>
                                <option value="convertito" \${lead.stato === 'convertito' ? 'selected' : ''} class="bg-green-100">✅ Convertito</option>
                                <option value="perso" \${lead.stato === 'perso' ? 'selected' : ''} class="bg-red-50">❌ Perso</option>
                                <option value="non_interessato" \${lead.stato === 'non_interessato' ? 'selected' : ''} class="bg-gray-100">⛔ Non Interessato</option>
                                <option value="da_ricontattare" \${lead.stato === 'da_ricontattare' ? 'selected' : ''} class="bg-yellow-100">🔄 Da Ricontattare</option>
                                <option value="non_risponde" \${lead.stato === 'non_risponde' ? 'selected' : ''} class="bg-orange-50">📵 Non Risponde</option>
                                <option value="numero_non_attivo" \${lead.stato === 'numero_non_attivo' ? 'selected' : ''} class="bg-red-100">🚫 Numero Non Attivo</option>
                                <option value="inps" \${lead.stato === 'inps' ? 'selected' : ''} class="bg-purple-50">🏛️ INPS</option>
                                <option value="problemi_economici" \${lead.stato === 'problemi_economici' ? 'selected' : ''} class="bg-pink-50">💰 Problemi Economici</option>
                            </select>
                        </td>
                        <td class="py-2 text-sm">
                            <div class="flex flex-wrap gap-[3px]">
                                <button 
                                    data-action="interactions"
                                    data-lead-id="\${lead.id}"
                                    class="px-2 py-1 bg-purple-500 text-white text-xs rounded hover:bg-purple-600 transition-colors relative action-btn"
                                    title="Gestisci Interazioni">
                                    💬
                                    <span class="interactions-count-\${lead.id} hidden absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold" style="font-size: 9px;"></span>
                                </button>
                                <button 
                                    data-action="contract"
                                    data-lead-id="\${lead.id}"
                                    data-piano="\${piano}"
                                    class="px-2 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600 transition-colors action-btn"
                                    title="Invia Contratto \${piano}">
                                    <i class="fas fa-file-contract"></i>
                                </button>
                                <button 
                                    data-action="brochure"
                                    data-lead-id="\${lead.id}"
                                    class="px-2 py-1 bg-green-500 text-white text-xs rounded hover:bg-green-600 transition-colors action-btn"
                                    title="Invia Brochure via Email">
                                    <i class="fas fa-book"></i>
                                </button>
                                <button 
                                    data-action="whatsapp"
                                    data-lead-id="\${lead.id}"
                                    data-telefono="\${lead.telefono || ''}"
                                    data-nome="\${(lead.nomeRichiedente || '').replace(/"/g, '')}"
                                    data-servizio="\${(lead.servizio || 'eCura').replace(/"/g, '')}"
                                    data-piano="\${(lead.piano || '').replace(/"/g, '')}"
                                    class="px-2 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700 transition-colors action-btn"
                                    title="Invia WhatsApp con Brochure">
                                    <i class="fab fa-whatsapp"></i>
                                </button>
                                <button 
                                    data-action="completion"
                                    data-lead-id="\${lead.id}"
                                    class="px-2 py-1 bg-purple-500 text-white text-xs rounded hover:bg-purple-600 transition-colors action-btn"
                                    title="Richiedi Completamento">
                                    <i class="fas fa-paper-plane"></i>
                                </button>
                                <button 
                                    data-action="manual-sign"
                                    data-lead-id="\${lead.id}"
                                    class="px-2 py-1 bg-yellow-600 text-white text-xs rounded hover:bg-yellow-700 transition-colors action-btn"
                                    title="Firma Manuale">
                                    🖊️
                                </button>
                                <button 
                                    data-action="send-proforma"
                                    data-lead-id="\${lead.id}"
                                    class="px-2 py-1 bg-orange-600 text-white text-xs rounded hover:bg-orange-700 transition-colors action-btn"
                                    title="Invia Proforma">
                                    💰
                                </button>
                                <button 
                                    data-action="manual-payment"
                                    data-lead-id="\${lead.id}"
                                    data-rateizzato="\${lead.rateizzazione_attiva ? '1' : '0'}"
                                    class="px-2 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700 transition-colors action-btn"
                                    title="Pagamento OK">
                                    ✅
                                </button>
                                <button 
                                    data-action="send-configuration"
                                    data-lead-id="\${lead.id}"
                                    class="px-2 py-1 bg-indigo-600 text-white text-xs rounded hover:bg-indigo-700 transition-colors action-btn"
                                    title="Form Configurazione">
                                    ⚙️
                                </button>
                                <button 
                                    data-action="send-benvenuto"
                                    data-lead-id="\${lead.id}"
                                    class="px-2 py-1 bg-teal-600 text-white text-xs rounded hover:bg-teal-700 transition-colors action-btn"
                                    title="Invia Email Benvenuto">
                                    🎉
                                </button>
                                <button 
                                    data-action="genera-ddt"
                                    data-lead-id="\${lead.id}"
                                    class="px-2 py-1 bg-gray-700 text-white text-xs rounded hover:bg-gray-800 transition-colors action-btn"
                                    title="Genera DDT + Dispositivo + Assistito">
                                    📦
                                </button>
                                <button 
                                    data-action="apply-discount"
                                    data-lead-id="\${lead.id}"
                                    data-codice-sconto="\${escapeHtml(lead.codice_sconto || '')}"
                                    class="px-2 py-1 \${hasSconto ? 'bg-orange-500 hover:bg-orange-600' : 'bg-yellow-400 hover:bg-yellow-500'} text-white text-xs rounded transition-colors action-btn"
                                    title="\${hasSconto ? 'Sconto: ' + escapeHtml(lead.codice_sconto || '') + ' — clicca per rimuovere o cambiare' : 'Applica Sconto'}">
                                    🏷️
                                </button>
                                <button 
                                    data-action="sconto-rinnovi"
                                    data-lead-id="\${lead.id}"
                                    data-sconto-perc="\${lead.sconto_percentuale || 0}"
                                    class="px-2 py-1 \${Number(lead.sconto_rinnovi_attivo) === 1 ? 'bg-purple-600 hover:bg-purple-700' : 'bg-gray-400 hover:bg-gray-500'} text-white text-xs rounded transition-colors action-btn"
                                    title="\${Number(lead.sconto_rinnovi_attivo) === 1 ? 'Eccezione attiva: sconto ' + Number(lead.sconto_rinnovi_percentuale) + '% anche sui rinnovi — clicca per rimuovere/modificare' : 'Eccezione: estendi lo sconto anche ai rinnovi'}">
                                    🔁
                                </button>
                                <button
                                    data-action="rateizzazione"
                                    data-lead-id="\${lead.id}"
                                    data-nome="\${escapeHtml((lead.nomeRichiedente||'') + ' ' + (lead.cognomeRichiedente||''))}"
                                    data-prezzo="\${lead.prezzo_scontato || lead.prezzo_anno || 0}"
                                    data-rateizzato="\${isRateizzato ? '1' : '0'}"
                                    class="px-2 py-1 \${isRateizzato ? (isSaldato ? 'bg-green-600 hover:bg-green-700' : 'bg-yellow-600 hover:bg-yellow-700') : 'bg-indigo-500 hover:bg-indigo-600'} text-white text-xs rounded transition-colors action-btn"
                                    title="\${isRateizzato ? (isSaldato ? 'Saldato — clicca per gestire' : 'Rateizzato — clicca per gestire') : 'Imposta Rateizzazione'}">
                                    📅
                                </button>
                                <button
                                    data-action="send-edit-form"
                                    data-lead-id="\${lead.id}"
                                    class="px-2 py-1 bg-cyan-600 text-white text-xs rounded hover:bg-cyan-700 transition-colors action-btn"
                                    title="Invia form modifica dati al lead">
                                    ✏️
                                </button>

                            </div>
                        </td>
                        <td class="py-3 pl-3">
                            <div class="flex space-x-1">
                                <button data-action="view" data-lead-id="\${lead.id}" 
                                        class="text-blue-600 hover:text-blue-800 px-1 crud-btn" 
                                        title="Visualizza">
                                    <i class="fas fa-eye"></i>
                                </button>
                                <button data-action="edit" data-lead-id="\${lead.id}" 
                                        class="text-green-600 hover:text-green-800 px-1 crud-btn" 
                                        title="Modifica">
                                    <i class="fas fa-edit"></i>
                                </button>
                                <button data-action="delete" data-lead-id="\${lead.id}" 
                                        class="text-red-600 hover:text-red-800 px-1 crud-btn" 
                                        title="Elimina">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                \`;
            }).join('');
            
            // Attach event listeners to dynamically created buttons
            setTimeout(() => {
                // Action buttons (contract, brochure, completion, interactions)
                document.querySelectorAll('.action-btn').forEach(btn => {
                    btn.addEventListener('click', function() {
                        const action = this.getAttribute('data-action');
                        const leadId = this.getAttribute('data-lead-id');
                        const piano = this.getAttribute('data-piano');
                        
                        if (action === 'interactions') openInteractionsModal(leadId);
                        else if (action === 'contract') sendContract(leadId, piano);
                        else if (action === 'brochure') sendBrochure(leadId);
                        else if (action === 'whatsapp') sendWhatsApp(this);
                        else if (action === 'completion') requestCompletion(leadId);
                        else if (action === 'manual-sign') manualSign(leadId);
                        else if (action === 'send-edit-form') sendEditForm(leadId);
                        else if (action === 'send-proforma') sendProforma(leadId);
                        else if (action === 'manual-payment') manualPayment(leadId, this.getAttribute('data-rateizzato') === '1');
                        else if (action === 'send-configuration') sendConfiguration(leadId);
                        else if (action === 'send-benvenuto') sendBenvenuto(leadId);
                        else if (action === 'genera-ddt') generaDDT(leadId);
                        else if (action === 'apply-discount') applyDiscount(leadId, this.getAttribute('data-codice-sconto'));
                        else if (action === 'sconto-rinnovi') scontoRinnovi(leadId, this.getAttribute('data-sconto-perc'));
                        else if (action === 'rateizzazione') openRateizzazioneModal(leadId, this.getAttribute('data-nome'), parseFloat(this.getAttribute('data-prezzo') || '0'), this.getAttribute('data-rateizzato') === '1');
                    });
                });
                
                // CRUD buttons (view, edit, delete)
                document.querySelectorAll('.crud-btn').forEach(btn => {
                    btn.addEventListener('click', function() {
                        const action = this.getAttribute('data-action');
                        const leadId = this.getAttribute('data-lead-id');
                        
                        if (action === 'view') viewLead(leadId);
                        else if (action === 'edit') editLead(leadId);
                        else if (action === 'delete') deleteLead(leadId);
                    });
                });
                
                // CM select dropdowns
                document.querySelectorAll('.cm-select').forEach(select => {
                    select.addEventListener('change', function() {
                        const leadId = this.getAttribute('data-lead-id');
                        const value = this.value;
                        updateContactManager(leadId, value);
                    });
                });

                // Temperatura select dropdowns
                document.querySelectorAll('.temp-select').forEach(select => {
                    select.addEventListener('change', function() {
                        const leadId = this.getAttribute('data-lead-id');
                        const value = this.value;
                        updateTemperatura(leadId, value);
                    });
                });
                
                // Status select dropdowns
                document.querySelectorAll('.status-select').forEach(select => {
                    select.addEventListener('change', function() {
                        const leadId = this.getAttribute('data-lead-id');
                        const value = this.value;
                        updateLeadStatus(leadId, value);
                        // Ricalcola temperatura automaticamente al cambio stato
                        calcTemperaturaAuto(leadId, value);
                    });
                });

                // Ricalcola temperatura automaticamente al render per i lead che non ce l'hanno
                document.querySelectorAll('.status-select').forEach(select => {
                    const leadId = select.getAttribute('data-lead-id');
                    const lead = allLeads.find(l => l.id === leadId);
                    if (lead && !lead.temperatura && lead.stato) {
                        calcTemperaturaAuto(leadId, lead.stato);
                    }
                });
            }, 0);
        }

        function applyFilters() {
            saveFilters(); // persiste i filtri correnti in localStorage
            const fonteFilter = document.getElementById('filterFonte').value; // es. '__CANALE__META' | '__ECURA_ALL__' | '__FONTE__Privati IRBEMA' | ''
            const sorgenteFilter = ''; // dismesso: non più usato
            const servizioFilter = document.getElementById('filterServizio').value;
            const pianoFilter = document.getElementById('filterPiano').value;
            const cmFilter = document.getElementById('filterCM').value;
            const tempFilter = document.getElementById('filterTemp').value;
            const statoFilter = document.getElementById('filterStato').value;
            const searchCognome = document.getElementById('searchCognome').value.toLowerCase().trim();

            const filtered = allLeads.filter(lead => {
                // ═══════════════════════════════════════════════════════════
                // FILTRO UNIFICATO FONTE/CANALE
                // Usa canale_acquisizione come fonte di verità per i lead eCura.
                // Per le altre fonti usa lead.fonte.
                //
                // Valori possibili di fonteFilter:
                //   ''                  → tutti i lead (nessun filtro)
                //   '__ECURA_ALL__'     → tutti i lead Form eCura (qualunque canale)
                //   '__CANALE__META'    → lead eCura con canale_acquisizione = 'META' o 'SOCIAL' (sinonimo HubSpot)
                //   '__CANALE__GOOGLE'  → lead eCura con canale_acquisizione = 'GOOGLE' o 'ORGANICO' (sinonimo HubSpot)
                //   '__CANALE__DIRETTO' → lead eCura con canale_acquisizione = 'DIRETTO'
                //   '__CANALE__ALTRO'   → lead eCura con canale_acquisizione = 'ALTRO', 'REFERRAL' o 'EMAIL' (sinonimi HubSpot)
                //   '__FONTE__Privati IRBEMA' → lead con fonte = 'Privati IRBEMA'
                //   '__FONTE__Form eCura x Test' → lead di test
                //   '__NO_FONTE__'      → lead con fonte = NULL/'' E canale_acquisizione = NULL/''
                // ═══════════════════════════════════════════════════════════
                const leadFonte = lead.fonte || '';
                const leadCanale = (lead.canale_acquisizione || '').toUpperCase(); // META/GOOGLE/DIRETTO/ALTRO (o sinonimi HubSpot)
                const leadDettaglio = lead.dettaglio_fonte || '';
                const isEcura = leadFonte === 'Form eCura' || leadFonte.startsWith('Form eCura_');
                const isLanding = leadDettaglio === 'ecura_landing';

                // Normalizzazione sinonimi HubSpot per matching canale
                const canaleNorm = leadCanale === 'ORGANICO' ? 'GOOGLE'
                                 : leadCanale === 'SOCIAL'   ? 'META'
                                 : (leadCanale === 'REFERRAL' || leadCanale === 'EMAIL') ? 'ALTRO'
                                 : leadCanale;

                let matchFonte = true;
                if (!fonteFilter) {
                    matchFonte = true; // nessun filtro
                } else if (fonteFilter === '__ECURA_ALL__') {
                    // Tutti i lead Form eCura incluse le landing
                    matchFonte = isEcura;
                } else if (fonteFilter.startsWith('__CANALE__')) {
                    // Filtra per canale_acquisizione (META/GOOGLE/DIRETTO/ALTRO) — Form eCura escluse landing
                    // Gestisce anche sinonimi HubSpot: ORGANICO→GOOGLE, SOCIAL→META, REFERRAL/EMAIL→ALTRO
                    const canaleTarget = fonteFilter.replace('__CANALE__', '');
                    matchFonte = isEcura && !isLanding && canaleNorm === canaleTarget;
                } else if (fonteFilter === '__LANDING_ALL__') {
                    // Tutti i lead dalla landing proprietaria
                    matchFonte = isLanding;
                } else if (fonteFilter.startsWith('__LANDING__')) {
                    // Landing per canale specifico
                    const canaleTarget = fonteFilter.replace('__LANDING__', '');
                    matchFonte = isLanding && canaleNorm === canaleTarget;
                } else if (fonteFilter.startsWith('__FONTE__')) {
                    // Filtra per fonte raw (IRBEMA, B2B, Test, ecc.)
                    const fonteTarget = fonteFilter.replace('__FONTE__', '');
                    matchFonte = leadFonte === fonteTarget;
                } else if (fonteFilter === '__NO_FONTE__') {
                    // Lead senza fonte né canale (NULL/empty in entrambi i campi)
                    matchFonte = !leadFonte && !leadCanale;
                } else if (fonteFilter === '__ECURA_NO_CANALE__') {
                    // Lead eCura (fonte='Form eCura') con canale_acquisizione NULL/empty
                    matchFonte = isEcura && !leadCanale;
                }

                const matchSorgente = true; // dismesso, sempre true
                
                // Filtro Servizio: cerca nel campo servizio o tipoServizio del DB
                // Normalizza: "eCura PRO" -> "PRO", "eCura FAMILY" -> "FAMILY"
                let leadServizio = lead.servizio || lead.tipoServizio || '';
                
                // Rimuovi "eCura " se presente per normalizzare
                if (leadServizio.includes('eCura')) {
                    leadServizio = leadServizio.replace(/eCura\s*/i, '').trim();
                }
                
                const matchServizio = !servizioFilter || leadServizio.toUpperCase() === servizioFilter.toUpperCase();
                
                // Filtro Piano: cerca nel campo piano o nelle note come fallback
                let leadPiano = 'BASE'; // default
                if (lead.piano) {
                    leadPiano = lead.piano.toUpperCase() === 'AVANZATO' ? 'AVANZATO' : 'BASE';
                } else if (lead.note) {
                    leadPiano = (lead.note.includes('Piano: AVANZATO') || lead.note.includes('AVANZATO')) ? 'AVANZATO' : 'BASE';
                }
                const matchPiano = !pianoFilter || leadPiano === pianoFilter;
                
                // Filtro CM: confronta con il campo cm del lead
                const leadCM = lead.cm || '';
                const matchCM = !cmFilter || 
                    (cmFilter === 'nessuno' && !leadCM) || 
                    (cmFilter !== 'nessuno' && leadCM === cmFilter);

                // Filtro Temperatura: caldo / tiepido / freddo / nessuna
                const leadTemp = (lead.temperatura || '').toLowerCase();
                const matchTemp = !tempFilter ||
                    (tempFilter === 'nessuna' && !leadTemp) ||
                    (tempFilter !== 'nessuna' && leadTemp === tempFilter);
                
                // Filtro Stato: confronta con il campo stato del lead
                const leadStato = (lead.stato || '').toLowerCase();
                const matchStato = !statoFilter || leadStato === statoFilter.toLowerCase();
                
                // Filtro cognome: cerca in cognomeRichiedente o cognomeAssistito
                const cognomeRichiedente = (lead.cognomeRichiedente || '').toLowerCase();
                const cognomeAssistito = (lead.cognomeAssistito || '').toLowerCase();
                const matchCognome = !searchCognome || 
                    cognomeRichiedente.includes(searchCognome) || 
                    cognomeAssistito.includes(searchCognome);
                
                return matchFonte && matchServizio && matchPiano && matchCM && matchTemp && matchStato && matchCognome;
            });

            renderLeadsTable(filtered);
        }

        function getPrezzoForService(servizio, piano) {
            const prezzi = {
                'FAMILY': { 'BASE': '390.00', 'AVANZATO': '690.00' },
                'PRO': { 'BASE': '480.00', 'AVANZATO': '840.00' },
                'PREMIUM': { 'BASE': '590.00', 'AVANZATO': '990.00' }
            };
            return prezzi[servizio]?.[piano] || '0.00';
        }

        // Funzioni per invio manuale documenti
        async function sendContract(leadId, piano) {
            if (!confirm('Generare e inviare contratto ' + (piano || 'BASE') + ' al lead?')) {
                return;
            }
            
            console.log('📄 Invio contratto - leadId:', leadId, 'piano:', piano);
            
            try {
                const response = await fetch('/api/leads/' + leadId + '/send-contract', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ tipoContratto: piano || 'BASE' })
                });
                
                const result = await response.json();
                
                console.log('📄 Risposta invio contratto:', result);
                
                if (result.success) {
                    alert("✅ Contratto inviato con successo!\\n\\nCodice: " + (result.contractCode || 'N/A') + "\\nTemplate: email_invio_contratto");
                    loadLeadsData(); // Ricarica i dati
                } else {
                    alert('❌ Errore: ' + (result.error || 'Errore sconosciuto') + (result.details ? "\\n\\nDettagli: " + result.details : ''));
                }
            } catch (error) {
                console.error('❌ Errore invio contratto:', error);
                alert('❌ Errore di comunicazione: ' + error.message);
            }
        }

        function sendWhatsApp(btn) {
            var telefono = btn.getAttribute('data-telefono') || '';
            var nome = btn.getAttribute('data-nome') || 'Cliente';
            var servizio = btn.getAttribute('data-servizio') || 'eCura';
            var piano = btn.getAttribute('data-piano') || '';
            if (!telefono) {
                alert('Numero di telefono non disponibile per questo lead.');
                return;
            }
            var numero = telefono.split(' ').join('').split('-').join('').split('(').join('').split(')').join('').split('.').join('');
            if (numero.charAt(0) !== '+') { numero = '39' + numero; }
            else { numero = numero.substring(1); }
            var brochureUrl = 'https://telemedcare-v12.pages.dev/assets/brochures/brochure-ecura.pdf';
            var pianoStr = piano ? ' - ' + piano : '';
            var nl = String.fromCharCode(10);
            var testo = 'Gentile ' + nome + ',' + nl + nl + 'Grazie per il suo interesse in ' + servizio + pianoStr + '.' + nl + nl + 'In allegato la brochure eCura:' + nl + brochureUrl + nl + nl + 'Siamo a sua disposizione per una consulenza gratuita, ci mandi le sue disponibilità' + nl + nl + 'Cordiali saluti,' + nl + 'Team eCura';
            window.open('https://wa.me/' + numero + '?text=' + encodeURIComponent(testo), '_blank');
        }

        async function sendBrochure(leadId) {
            if (!confirm('Inviare brochure al lead?')) {
                return;
            }
            
            try {
                const response = await fetch(\`/api/leads/\${leadId}/send-brochure\`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' }
                });
                
                const result = await response.json();
                
                if (result.success) {
                    alert("✅ Brochure inviata con successo!\\nTemplate: email_invio_brochure");
                    loadLeadsData(); // Ricarica i dati
                } else {
                    alert('❌ Errore: ' + result.error);
                }
            } catch (error) {
                alert('❌ Errore di comunicazione: ' + error.message);
            }
        }

        async function requestCompletion(leadId) {
            if (!confirm('Inviare email di richiesta completamento dati al lead?')) {
                return;
            }
            
            try {
                const response = await fetch(\`/api/leads/\${leadId}/request-completion?sendEmail=true\`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include'
                });
                
                const result = await response.json();
                
                if (result.success) {
                    alert("✅ Email di completamento inviata con successo!\\nLink: " + (result.token?.completionUrl || result.completionUrl) + "\\nScadenza: " + (result.token?.expiresAt || result.expiresAt));
                    loadLeadsData(); // Ricarica i dati
                } else {
                    // Gestisci caso lead già completo
                    if (result.error && result.error.includes('già completo')) {
                        alert("ℹ️ Tutti i dati del lead sono già completi.\\n\\nNon è necessario inviare una email di richiesta completamento.");
                    } else {
                        alert('❌ Errore: ' + result.error);
                    }
                }
            } catch (error) {
                alert('❌ Errore di comunicazione: ' + error.message);
            }
        }

        // ============================================
        // NUOVE FUNZIONI AZIONI MANUALI
        // ============================================

        // Traccia i leadId per cui è in corso una firma manuale (anti-doppio-invio)
        const _manualSignInProgress = new Set();

        async function manualSign(leadId) {
            // ── GUARD: già in corso per questo lead ──────────────────────────────
            if (_manualSignInProgress.has(leadId)) {
                alert('⏳ Invio già in corso per questo lead, attendere...');
                return;
            }

            if (!confirm("🖊️ Firmare manualmente il contratto per questo lead?\\n\\nVerrà generata una proforma automaticamente.")) {
                return;
            }

            // ── Disabilita tutti i bottoni manual-sign per questo lead ────────────
            const btns = document.querySelectorAll(\`[data-action="manual-sign"][data-lead-id="\${leadId}"]\`);
            btns.forEach(b => {
                b.disabled = true;
                b.textContent = '⏳';
                b.title = 'Invio in corso...';
            });
            _manualSignInProgress.add(leadId);

            try {
                const response = await fetch(\`/api/leads/\${leadId}/manual-sign\`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include'
                });
                
                const result = await response.json();
                
                if (result.success) {
                    if (result.duplicate) {
                        alert("ℹ️ Contratto già firmato in precedenza.\\n\\nProforma già inviata: " + (result.proformaId || 'N/A') + "\\n\\nNessun nuovo invio effettuato.");
                    } else {
                        alert("✅ Contratto firmato manualmente!\\n\\nCodice: " + (result.contractId || 'N/A') + "\\nProforma: " + (result.proformaId || 'N/A'));
                    }
                    loadLeadsData();
                } else {
                    alert('❌ Errore: ' + (result.error || 'Errore sconosciuto'));
                    // In caso di errore riabilita i bottoni per permettere un nuovo tentativo
                    btns.forEach(b => {
                        b.disabled = false;
                        b.textContent = '🖊️';
                        b.title = 'Firma manuale contratto';
                    });
                }
            } catch (error) {
                alert('❌ Errore di comunicazione: ' + error.message);
                // In caso di errore di rete riabilita i bottoni
                btns.forEach(b => {
                    b.disabled = false;
                    b.textContent = '🖊️';
                    b.title = 'Firma manuale contratto';
                });
            } finally {
                _manualSignInProgress.delete(leadId);
            }
        }

        async function sendProforma(leadId) {
            if (!confirm('💰 Inviare proforma al lead?')) {
                return;
            }
            
            try {
                const response = await fetch(\`/api/leads/\${leadId}/send-proforma\`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include'
                });
                
                const result = await response.json();
                
                if (result.success) {
                    alert("✅ Proforma inviata con successo!\\n\\nServizio: " + (result.servizio || 'N/A') + "\\nPiano: " + (result.piano || 'N/A') + "\\nNumero: " + (result.proformaId || 'N/A') + "\\nImporto: €" + (result.importo || 'N/A'));
                    loadLeadsData();
                } else {
                    alert('❌ Errore: ' + (result.error || 'Errore sconosciuto'));
                }
            } catch (error) {
                alert('❌ Errore di comunicazione: ' + error.message);
            }
        }

        // ============================================
        // SEND EDIT FORM — Invia form modifica dati al lead
        // ============================================
        const _editFormInProgress = new Set();

        async function sendEditForm(leadId) {
            if (_editFormInProgress.has(leadId)) {
                alert('⏳ Invio già in corso, attendere…');
                return;
            }
            if (!confirm('✏️ Inviare al lead un link per modificare i propri dati?\\n\\nIl link sarà valido per 7 giorni.')) {
                return;
            }

            // Disabilita bottone
            const btns = document.querySelectorAll(\`[data-action="send-edit-form"][data-lead-id="\${leadId}"]\`);
            btns.forEach(b => { b.disabled = true; b.textContent = '⏳'; b.title = 'Invio in corso...'; });
            _editFormInProgress.add(leadId);

            try {
                const response = await fetch(\`/api/leads/\${leadId}/send-edit-form\`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include'
                });
                const result = await response.json();
                if (result.success) {
                    alert('✅ Form modifica dati inviato!\\n\\n' + (result.message || ''));
                } else {
                    alert('❌ Errore: ' + (result.error || 'Errore sconosciuto'));
                }
            } catch (error) {
                alert('❌ Errore di comunicazione: ' + error.message);
            } finally {
                // Riabilita SEMPRE il bottone (sia successo che errore che eccezione)
                _editFormInProgress.delete(leadId);
                btns.forEach(b => { b.disabled = false; b.textContent = '✏️'; b.title = 'Invia form modifica dati'; });
            }
        }

        async function manualPayment(leadId, isRateizzato) {
            // ── LEAD RATEIZZATO: mostra modale rate ──────────────────────────────
            if (isRateizzato) {
                // Crea modale se non esiste (struttura fissa, contenuto dinamico)
                if (!document.getElementById('rataPaymentModal')) {
                    const m = document.createElement('div');
                    m.id = 'rataPaymentModal';
                    m.style.cssText = 'display:none;position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:10000;align-items:center;justify-content:center;padding:16px;';
                    // Click fuori chiude
                    m.addEventListener('click', function(e){ if(e.target===m) m.style.display='none'; });
                    m.innerHTML = \`
                        <div style="background:#fff;border-radius:16px;width:min(560px,96vw);max-height:88vh;display:flex;flex-direction:column;box-shadow:0 8px 40px rgba(0,0,0,.25);overflow:hidden;">
                            <!-- Header fisso -->
                            <div style="padding:20px 24px 16px;border-bottom:1px solid #e5e7eb;flex-shrink:0;">
                                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px;">
                                    <h3 style="font-size:1.1rem;font-weight:700;color:#1f2937;margin:0;">💳 Registra pagamento rata</h3>
                                    <button onclick="document.getElementById('rataPaymentModal').style.display='none'"
                                            style="background:none;border:none;font-size:1.4rem;cursor:pointer;color:#9ca3af;line-height:1;padding:0 2px;">✕</button>
                                </div>
                                <p id="rataPaymentSubtitle" style="font-size:.84rem;color:#6b7280;margin:0;"></p>
                            </div>
                            <!-- Lista rate — scrollabile -->
                            <div id="rataPaymentList" style="flex:1;overflow-y:auto;padding:12px 24px;">
                                <p style="color:#6b7280;font-size:.88rem;">Caricamento rate...</p>
                            </div>
                            <!-- Footer fisso -->
                            <div style="padding:14px 24px;border-top:1px solid #e5e7eb;flex-shrink:0;display:flex;justify-content:flex-end;">
                                <button onclick="document.getElementById('rataPaymentModal').style.display='none'"
                                        style="padding:9px 22px;border:1.5px solid #d1d5db;border-radius:8px;background:#fff;color:#374151;font-size:.9rem;font-weight:600;cursor:pointer;">
                                    Chiudi
                                </button>
                            </div>
                        </div>\`;
                    document.body.appendChild(m);
                }

                // Stato interno modale
                window._rataPayLeadId = leadId;

                // Reset lista
                document.getElementById('rataPaymentList').innerHTML =
                    '<p style="color:#6b7280;font-size:.88rem;padding:8px 0;">Caricamento rate...</p>';
                document.getElementById('rataPaymentSubtitle').textContent = '';

                const modal = document.getElementById('rataPaymentModal');
                modal.style.display = 'flex';

                // Carica rate dal server
                try {
                    const res = await fetch(\`/api/leads/\${leadId}/rateizzazione\`, { credentials: 'include' });
                    const data = await res.json();
                    if (!data.success || !data.rate || data.rate.length === 0) {
                        document.getElementById('rataPaymentList').innerHTML =
                            '<p style="color:#dc2626;font-size:.88rem;">Nessuna rata trovata per questo lead.</p>';
                        return;
                    }

                    document.getElementById('rataPaymentSubtitle').textContent =
                        \`\${data.rate_pagate}/\${data.rate_totali} rate pagate · €\${data.totale_pagato.toFixed(2)} di €\${data.totale_rate.toFixed(2)} incassati\`;

                    const statusColors = { PAGATA:'#16a34a', ATTESA:'#d97706', SCADUTA:'#dc2626', ANNULLATA:'#6b7280' };
                    const statusLabels = { PAGATA:'✅ Pagata', ATTESA:'⏳ In attesa', SCADUTA:'⚠️ Scaduta', ANNULLATA:'🚫 Annullata' };
                    const todayIso = new Date().toISOString().slice(0,10);

                    const cards = data.rate.map(r => {
                        const color  = statusColors[r.status] || '#6b7280';
                        const label  = statusLabels[r.status] || r.status;
                        const canPay = r.status !== 'PAGATA' && r.status !== 'ANNULLATA';
                        const rowBg  = r.status === 'PAGATA' ? '#f0fdf4' : r.status === 'SCADUTA' ? '#fff5f5' : '#fff';
                        const border = r.status === 'PAGATA' ? '#bbf7d0' : r.status === 'SCADUTA' ? '#fecaca' : '#e5e7eb';

                        const formHtml = canPay ? \`
                            <div id="rataForm_\${r.id}" style="display:none;margin-top:12px;padding:14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;">
                                <p style="font-size:.82rem;font-weight:600;color:#374151;margin:0 0 10px;">
                                    Segna come <span style="color:#16a34a;">PAGATA</span>: Rata \${r.numero_rata} — €\${Number(r.importo).toFixed(2)}
                                </p>
                                <div style="display:flex;gap:10px;margin-bottom:10px;flex-wrap:wrap;">
                                    <div style="flex:1;min-width:140px;">
                                        <label style="font-size:.78rem;font-weight:600;color:#374151;display:block;margin-bottom:4px;">Metodo pagamento</label>
                                        <select id="rataMetodo_\${r.id}" style="width:100%;padding:7px 9px;border:1.5px solid #d1d5db;border-radius:7px;font-size:.85rem;background:#fff;">
                                            <option value="BONIFICO">Bonifico</option>
                                            <option value="STRIPE">Carta / Stripe</option>
                                            <option value="CONTANTI">Contanti</option>
                                            <option value="PAYPAL">PayPal</option>
                                            <option value="altro">Altro</option>
                                        </select>
                                    </div>
                                    <div style="flex:1;min-width:130px;">
                                        <label style="font-size:.78rem;font-weight:600;color:#374151;display:block;margin-bottom:4px;">Data pagamento</label>
                                        <input type="date" id="rataData_\${r.id}" value="\${todayIso}"
                                               style="width:100%;padding:7px 9px;border:1.5px solid #d1d5db;border-radius:7px;font-size:.85rem;background:#fff;">
                                    </div>
                                </div>
                                <div style="margin-bottom:12px;">
                                    <label style="font-size:.78rem;font-weight:600;color:#374151;display:block;margin-bottom:4px;">
                                        Riferimento / Causale <span style="font-weight:400;color:#9ca3af;">(facoltativo)</span>
                                    </label>
                                    <input type="text" id="rataRif_\${r.id}" placeholder="es. CRO12345, causale bonifico..."
                                           style="width:100%;padding:7px 9px;border:1.5px solid #d1d5db;border-radius:7px;font-size:.85rem;background:#fff;box-sizing:border-box;">
                                </div>
                                <div style="display:flex;gap:8px;justify-content:flex-end;">
                                    <button onclick="document.getElementById('rataForm_\${r.id}').style.display='none'"
                                            style="padding:7px 16px;border:1.5px solid #d1d5db;border-radius:7px;background:#fff;color:#6b7280;font-size:.85rem;cursor:pointer;">
                                        Annulla
                                    </button>
                                    <button id="rataConfirm_\${r.id}" onclick="confirmRataPayment(\${r.id})"
                                            style="padding:7px 18px;background:#16a34a;color:#fff;border:none;border-radius:7px;font-size:.85rem;font-weight:700;cursor:pointer;">
                                        ✅ Conferma pagamento
                                    </button>
                                </div>
                            </div>\` : '';

                        return \`
                            <div style="border:1px solid \${border};border-radius:10px;padding:14px 16px;margin-bottom:10px;background:\${rowBg};">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
                                    <div style="flex:1;min-width:160px;">
                                        <div style="font-size:.95rem;font-weight:700;color:#1f2937;margin-bottom:2px;">
                                            Rata \${r.numero_rata}
                                        </div>
                                        <div style="font-size:.82rem;color:#6b7280;">
                                            €\${Number(r.importo).toFixed(2)} · scad. \${r.data_scadenza ? r.data_scadenza.substring(0,10) : '—'}
                                        </div>
                                    </div>
                                    <div style="display:flex;align-items:center;gap:10px;flex-shrink:0;">
                                        <span style="font-size:.85rem;font-weight:700;color:\${color};">\${label}</span>
                                        \${canPay ? '<button onclick="openRataForm(' + r.id + ')" style="padding:7px 16px;background:#2563eb;color:#fff;border:none;border-radius:7px;font-size:.84rem;font-weight:700;cursor:pointer;white-space:nowrap;">Segna pagata</button>' : ''}
                                    </div>
                                </div>
                                \${formHtml}
                            </div>\`;
                    }).join('');

                    document.getElementById('rataPaymentList').innerHTML = cards;
                } catch(e) {
                    document.getElementById('rataPaymentList').innerHTML =
                        '<p style="color:#dc2626;font-size:.88rem;">Errore caricamento rate: ' + e.message + '</p>';
                }
                return;
            }

            // ── LEAD NON RATEIZZATO: comportamento originale ─────────────────────
            if (!confirm("✅ Confermare pagamento per questo lead?\\n\\nVerrà inviata la email con il form di configurazione.")) {
                return;
            }
            try {
                const response = await fetch(\`/api/leads/\${leadId}/manual-payment\`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include'
                });
                const result = await response.json();
                if (result.success) {
                    alert("✅ Pagamento confermato!\\n\\nEmail di configurazione inviata al cliente: " + (result.email || 'N/A'));
                    loadLeadsData();
                } else {
                    alert('❌ Errore: ' + (result.error || 'Errore sconosciuto'));
                }
            } catch (error) {
                alert('❌ Errore di comunicazione: ' + error.message);
            }
        }

        // selectRataForPayment non più usata (form inline per rata)
        function selectRataForPayment(_rataId, _label, _btn) { /* legacy no-op */ }

        // Apre il form inline della rata selezionata, chiude gli altri
        function openRataForm(rataId) {
            document.querySelectorAll('[id^="rataForm_"]').forEach(function(f) {
                f.style.display = 'none';
            });
            var form = document.getElementById('rataForm_' + rataId);
            if (form) form.style.display = 'block';
        }

        async function confirmRataPayment(rataId) {
            var leadId  = window._rataPayLeadId;
            var metodoEl  = document.getElementById('rataMetodo_' + rataId);
            var dataEl    = document.getElementById('rataData_'   + rataId);
            var rifEl     = document.getElementById('rataRif_'    + rataId);
            var metodo  = metodoEl  ? metodoEl.value  : 'BONIFICO';
            var dataPag = dataEl    ? dataEl.value    : new Date().toISOString().slice(0,10);
            var rif     = rifEl     ? rifEl.value.trim() : '';

            var btn = document.getElementById('rataConfirm_' + rataId);
            if (btn) { btn.disabled = true; btn.textContent = 'Salvataggio...'; }

            try {
                const res = await fetch(\`/api/leads/\${leadId}/rate/\${rataId}\`, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                    body: JSON.stringify({
                        status: 'PAGATA',
                        metodo_pagamento: metodo,
                        data_pagamento: dataPag || new Date().toISOString().slice(0,10),
                        riferimento: rif || null
                    })
                });
                const result = await res.json();
                if (result.success) {
                    document.getElementById('rataPaymentModal').style.display = 'none';
                    var msg = '✅ ' + (result.message || 'Rata segnata come PAGATA con successo!');
                    if (result.email_configurazione_inviata === true) {
                        msg += "\\n\\n📧 Email con form di configurazione inviata al cliente!";
                    } else if (result.email_configurazione_tentata === true && result.email_configurazione_inviata === false) {
                        msg += "\\n\\n⚠️ Attenzione: errore nell'invio email configurazione. Usa il pulsante ⚙️ per rinviarla manualmente.";
                    }
                    alert(msg);
                    loadLeadsData();
                } else {
                    alert('❌ Errore: ' + (result.error || 'Errore sconosciuto'));
                    if (btn) { btn.disabled = false; btn.textContent = '✅ Conferma pagamento'; }
                }
            } catch(e) {
                alert('❌ Errore di comunicazione: ' + e.message);
                if (btn) { btn.disabled = false; btn.textContent = '✅ Conferma pagamento'; }
            }
        }

        async function sendConfiguration(leadId) {
            if (!confirm('⚙️ Inviare email con form di configurazione al lead?')) {
                return;
            }
            
            try {
                const response = await fetch(\`/api/leads/\${leadId}/send-configuration\`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include'
                });
                
                const result = await response.json();
                
                if (result.success) {
                    alert("✅ Email configurazione inviata!\\n\\nLink configurazione: " + (result.configUrl || 'N/A'));
                    loadLeadsData();
                } else {
                    alert('❌ Errore: ' + (result.error || 'Errore sconosciuto'));
                }
            } catch (error) {
                alert('❌ Errore di comunicazione: ' + error.message);
            }
        }

        async function sendBenvenuto(leadId) {
            if (!confirm('Inviare email di BENVENUTO al cliente? Verra inviata con importo IVA corretto e dispositivo aggiornato.')) return;
            try {
                const response = await fetch('/api/leads/' + leadId + '/send-benvenuto', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include'
                });
                const result = await response.json();
                if (result.success) {
                    alert('OK - Email benvenuto inviata!');
                    loadLeadsData();
                } else {
                    alert('ERRORE: ' + (result.error || 'Errore sconosciuto'));
                }
            } catch (error) {
                alert('ERRORE di comunicazione: ' + error.message);
            }
        }

        // ---------------------------------------------------------------
        // _generaDdtCore(leadId, aid)
        //   aid = null  → chiama POST /api/leads/:id/genera-ddt  (primario)
        //   aid = 123   → chiama POST /api/leads/:id/assistiti/:aid/genera-ddt
        // ---------------------------------------------------------------
        async function _generaDdtCore(leadId, aid) {
            const isPrimario = (aid === null || aid === undefined);
            const endpoint   = isPrimario
                ? \`/api/leads/\${leadId}/genera-ddt\`
                : \`/api/leads/\${leadId}/assistiti/\${aid}/genera-ddt\`;

            try {
                // Primo tentativo senza IMEI:
                //   - se DDT esiste già il backend lo riusa
                //   - se non esiste restituisce needsImei:true
                const r1 = await fetch(endpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                    body: JSON.stringify({})
                });
                const res1 = await r1.json();

                if (res1.success) {
                    if (isPrimario) {
                        alert('OK - ' + res1.message +
                            ' | DDT: '      + (res1.ddt&&res1.ddt.numero) +
                            ' | IMEI: '     + (res1.ddt&&res1.ddt.imei) +
                            ' | Assistito: '+ (res1.assistito&&res1.assistito.nome));
                    } else {
                        showToast(\`✅ DDT generato (\${res1.ddt&&res1.ddt.numero||''})\`, 'success');
                    }
                    loadLeadsData();
                    return;
                }

                if (res1.needsImei) {
                    const imei = prompt("Nessun DDT trovato.\\nInserisci IMEI del dispositivo:");
                    if (!imei || !imei.trim()) return;
                    const telefonoSim  = prompt('Numero SIM (Invio per saltare):') || '';
                    const numeroDdt    = prompt('Numero DDT (vuoto = auto-incremento):') || '';
                    const dataConsegna = prompt('Data consegna (YYYY-MM-DD, vuoto = oggi):') || '';
                    const note         = prompt('Note (opzionale):') || '';
                    if (!confirm('Confermi creazione DDT + Dispositivo + Assistito?' +
                        "\\nIMEI: " + imei.trim() +
                        "\\nSIM: "  + (telefonoSim||'-') +
                        "\\nN.DDT: "+ (numeroDdt||'auto') +
                        "\\nData: " + (dataConsegna||'oggi'))) return;

                    const r2 = await fetch(endpoint, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        credentials: 'include',
                        body: JSON.stringify({ imei: imei.trim(), telefonoSim, numeroDdt, dataConsegna, note })
                    });
                    const res2 = await r2.json();
                    if (res2.success) {
                        if (isPrimario) {
                            alert('OK - ' + res2.message +
                                ' | DDT: '      + (res2.ddt&&res2.ddt.numero) +
                                ' | IMEI: '     + (res2.ddt&&res2.ddt.imei) +
                                ' | Assistito: '+ (res2.assistito&&res2.assistito.nome));
                        } else {
                            showToast(\`✅ DDT creato (\${res2.ddt&&res2.ddt.numero||''})\`, 'success');
                        }
                        loadLeadsData();
                    } else {
                        alert('ERRORE: ' + (res2.error || 'Errore sconosciuto'));
                    }
                    return;
                }

                alert('ERRORE: ' + (res1.error || 'Errore sconosciuto'));
            } catch (err) {
                alert('ERRORE di comunicazione: ' + err.message);
            }
        }

        // ---------------------------------------------------------------
        // generaDDT(leadId)  — bottone 📦 nella riga tabella leads
        // Se il lead ha assistiti aggiuntivi mostra un pannello di selezione
        // così l'operatore può scegliere per quale assistito generare il DDT.
        // ---------------------------------------------------------------
        async function generaDDT(leadId) {
            // 1. Controlla se ci sono assistiti aggiuntivi
            let assistitiAggiuntivi = [];
            try {
                const r = await fetch(\`/api/leads/\${leadId}/assistiti\`, { credentials: 'include' });
                const d = await r.json();
                if (d.success) assistitiAggiuntivi = d.assistiti || [];
            } catch (_) { /* non bloccante: se il fetch fallisce procedi col primario */ }

            // 2a. Lead senza assistiti aggiuntivi → comportamento originale, diretto
            if (assistitiAggiuntivi.length === 0) {
                await _generaDdtCore(leadId, null);
                return;
            }

            // 2b. Lead con assistiti aggiuntivi → mostra pannello di selezione
            // Rimuovi eventuali pannelli precedenti rimasti aperti
            const oldPanel = document.getElementById('_ddtSelectPanel');
            if (oldPanel) oldPanel.remove();

            const panel = document.createElement('div');
            panel.id = '_ddtSelectPanel';
            panel.style.cssText = [
                'position:fixed;inset:0;z-index:9999',
                'background:rgba(0,0,0,.5)',
                'display:flex;align-items:center;justify-content:center',
            ].join(';');

            const btnsPrimario = \`
                <button id="_ddtSelPrim"
                    style="display:flex;align-items:center;gap:8px;width:100%;padding:10px 14px;
                           border:1.5px solid #d1d5db;border-radius:8px;background:#f9fafb;
                           cursor:pointer;font-size:14px;text-align:left;transition:background .15s"
                    onmouseover="this.style.background='#eff6ff'"
                    onmouseout="this.style.background='#f9fafb'">
                    🧑 Assistito Primario <span style="margin-left:auto;font-size:11px;color:#6b7280">(dati lead)</span>
                </button>\`;

            const btnsExtra = assistitiAggiuntivi.map(a => \`
                <button data-aid="\${a.id}"
                    style="display:flex;align-items:center;gap:8px;width:100%;padding:10px 14px;
                           border:1.5px solid #d1d5db;border-radius:8px;background:#f9fafb;
                           cursor:pointer;font-size:14px;text-align:left;transition:background .15s"
                    onmouseover="this.style.background='#eff6ff'"
                    onmouseout="this.style.background='#f9fafb'">
                    👤 \${a.nome||''} \${a.cognome||''}
                    \${a.codice_fiscale ? '<span style="font-family:monospace;font-size:12px;color:#6b7280"> — ' + a.codice_fiscale + '</span>' : ''}
                    <span style="margin-left:auto;font-size:11px;color:#6366f1">aggiuntivo</span>
                </button>\`).join('');

            panel.innerHTML = \`
                <div style="background:#fff;border-radius:16px;padding:28px 32px;
                            width:min(420px,92vw);box-shadow:0 8px 40px rgba(0,0,0,.22)">
                    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
                        <h3 style="margin:0;font-size:17px;font-weight:700;color:#111827">
                            📦 Per quale assistito generare il DDT?
                        </h3>
                        <button id="_ddtSelClose"
                            style="background:none;border:none;cursor:pointer;font-size:20px;
                                   color:#9ca3af;line-height:1;padding:0 4px">✕</button>
                    </div>
                    <p style="font-size:12px;color:#6b7280;margin:0 0 14px">
                        Questo lead ha \${assistitiAggiuntivi.length} assistito/i aggiuntivo/i.<br>
                        Seleziona il destinatario del DDT:
                    </p>
                    <div style="display:flex;flex-direction:column;gap:8px">
                        \${btnsPrimario}
                        \${btnsExtra}
                    </div>
                    <p style="font-size:11px;color:#9ca3af;margin:14px 0 0;text-align:center">
                        Per tutti gli assistiti aggiuntivi puoi usare anche i bottoni 📦 DDT nel modale Visualizza Lead.
                    </p>
                </div>\`;

            document.body.appendChild(panel);

            // Handler chiusura
            document.getElementById('_ddtSelClose').onclick = () => panel.remove();
            panel.addEventListener('click', e => { if (e.target === panel) panel.remove(); });

            // Handler selezione primario
            document.getElementById('_ddtSelPrim').onclick = async () => {
                panel.remove();
                await _generaDdtCore(leadId, null);
            };

            // Handler selezione assistiti aggiuntivi
            panel.querySelectorAll('[data-aid]').forEach(btn => {
                btn.onclick = async () => {
                    const aid = btn.getAttribute('data-aid');
                    panel.remove();
                    await _generaDdtCore(leadId, aid);
                };
            });
        }

        // ============================================
        // DISCOUNT FUNCTIONS
        // ============================================

        async function scontoRinnovi(leadId, scontoPercLead) {
            try {
                const st = await (await fetch('/api/leads/' + leadId + '/sconto-rinnovi', { credentials: 'include' })).json();
                if (!st.success) { alert('❌ ' + (st.error || 'Errore')); return; }
                if (st.attivo) {
                    const ch = prompt(
                        '🔁 ECCEZIONE attiva sul lead ' + leadId + ':\\n' +
                        'sconto ' + st.percentuale + '% anche sui RINNOVI (rinnovo € ' + st.rinnovoBase.toFixed(2) + ' + IVA = € ' + st.rinnovoIvaInclusa.toFixed(2) + ' IVA incl.)\\n\\n' +
                        '• Lascia VUOTO e premi OK per RIMUOVERE l eccezione\\n' +
                        '• Inserisci una nuova percentuale per MODIFICARE\\n' +
                        '• Annulla per non fare nulla',
                        String(st.percentuale)
                    );
                    if (ch === null) return;
                    if (ch.trim() === '') {
                        if (!confirm('Confermi la rimozione dell eccezione? I rinnovi futuri torneranno a tariffa di listino (€ ' + st.listinoRinnovo + ' + IVA).')) return;
                        const r = await (await fetch('/api/leads/' + leadId + '/sconto-rinnovi', { method: 'DELETE', credentials: 'include' })).json();
                        alert(r.success ? '✅ ' + r.message : '❌ ' + (r.error || 'Errore'));
                        if (r.success) loadLeadsData();
                        return;
                    }
                    await _doScontoRinnovi(leadId, ch.trim().replace(',', '.'));
                } else {
                    const def = Number(scontoPercLead) > 0 ? String(Number(scontoPercLead)) : '';
                    const p = prompt(
                        '🔁 ECCEZIONE COMMERCIALE — estendi lo sconto anche ai RINNOVI futuri\\n' +
                        'Lead: ' + leadId + '\\n\\n' +
                        'Di default i rinnovi NON sono scontati (rinnovo di listino € ' + st.listinoRinnovo + ' + IVA).\\n' +
                        'Percentuale di sconto da applicare ai rinnovi:',
                        def
                    );
                    if (p === null || !p.trim()) return;
                    await _doScontoRinnovi(leadId, p.trim().replace(',', '.'));
                }
            } catch (err) {
                alert('❌ Errore di comunicazione: ' + err.message);
            }
        }

        async function _doScontoRinnovi(leadId, percentuale) {
            const pct = Number(percentuale);
            if (!(pct > 0 && pct < 100)) { alert('❌ Percentuale non valida'); return; }
            if (!confirm('Confermi: sconto ' + pct + '% anche sui rinnovi del lead ' + leadId + '?\\n(Eccezione commerciale, vale solo per questo cliente)')) return;
            const r = await (await fetch('/api/leads/' + leadId + '/sconto-rinnovi', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ percentuale: pct, applicato_da: 'operatore' })
            })).json();
            alert(r.success ? '✅ ' + r.message : '❌ ' + (r.error || 'Errore'));
            if (r.success) loadLeadsData();
        }

        async function applyDiscount(leadId, currentCodice) {
            // Se ha già uno sconto, chiedi se rimuovere o cambiare
            if (currentCodice && currentCodice.trim() !== '') {
                const choice = prompt(
                    '🏷️ Sconto attivo: ' + currentCodice + "\\n\\n" +
                    "Opzioni:\\n" +
                    "• Premi OK con campo vuoto per RIMUOVERE lo sconto\\n" +
                    "• Inserisci un nuovo codice per SOSTITUIRE lo sconto\\n" +
                    '• Annulla per non fare nulla',
                    currentCodice
                );
                if (choice === null) return; // Annullato
                if (choice.trim() === '') {
                    // Rimuovi sconto
                    if (!confirm('Confermi rimozione sconto ' + currentCodice + ' dal lead ' + leadId + '?')) return;
                    try {
                        const r = await fetch('/api/leads/' + leadId + '/apply-discount', {
                            method: 'DELETE',
                            credentials: 'include'
                        });
                        const res = await r.json();
                        if (res.success) {
                            alert('✅ Sconto rimosso.');
                            loadLeadsData();
                        } else {
                            alert('❌ Errore: ' + (res.error || 'Errore sconosciuto'));
                        }
                    } catch (err) {
                        alert('❌ Errore di comunicazione: ' + err.message);
                    }
                    return;
                }
                // Applica nuovo codice (sostituisce il vecchio)
                await _doApplyDiscount(leadId, choice.trim().toUpperCase());
            } else {
                // Nessuno sconto attivo: chiedi codice
                const codice = prompt(
                    "🏷️ Inserisci codice sconto da applicare al lead:\\n" + leadId + "\\n\\n" +
                    "Esempi: AON2026, DOUBLEYOU2026\\n" +
                    '(oppure qualsiasi codice attivo nel sistema)'
                );
                if (!codice || !codice.trim()) return;
                await _doApplyDiscount(leadId, codice.trim().toUpperCase());
            }
        }

        async function _doApplyDiscount(leadId, codice) {
            try {
                const r = await fetch('/api/leads/' + leadId + '/apply-discount', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                    body: JSON.stringify({ codice, applicato_da: 'operatore' })
                });
                const res = await r.json();
                if (res.success) {
                    alert('✅ ' + res.message);
                    loadLeadsData();
                } else {
                    // Messaggio specifico per ogni causa
                    const reason = res.reason || '';
                    let msg = res.error || res.message || 'Errore sconosciuto';
                    if (reason === 'EXPIRED_CODE')   msg = '⏰ Codice scaduto: ' + msg;
                    else if (reason === 'EXHAUSTED_CODE') msg = '🚫 Codice esaurito (utilizzi finiti): ' + msg;
                    else if (reason === 'INVALID_CODE')   msg = '❌ Codice non trovato o non attivo: ' + msg;
                    else if (reason === 'LEAD_NOT_FOUND') msg = '❌ Lead non trovato: ' + msg;
                    else if (reason === 'NO_PRICE')       msg = '⚠️ Lead senza prezzo_anno: ' + msg;
                    else msg = '❌ ' + msg;
                    alert(msg);
                }
            } catch (err) {
                alert('❌ Errore di comunicazione: ' + err.message);
            }
        }

        // ════════════════════════════════════════════════════════════════════
        // RATEIZZAZIONE — Modal + JS
        // ════════════════════════════════════════════════════════════════════

        // Inietta il modal nel DOM (una volta sola)
        (function injectRateizzazioneModal() {
            if (document.getElementById('rateizzazioneModal')) return;
            const html = \`
              <div id="rateizzazioneModal" style="display:none;position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:9999;align-items:center;justify-content:center;padding:12px;box-sizing:border-box;">
              <div style="background:#fff;border-radius:16px;padding:20px 22px;max-width:720px;width:100%;max-height:94vh;overflow-y:auto;overflow-x:hidden;box-shadow:0 8px 40px rgba(0,0,0,.18);box-sizing:border-box;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;">
                  <h2 style="font-size:18px;font-weight:700;color:#1f2937;margin:0;">📅 Rateizzazione pagamento</h2>
                  <button onclick="closeRateizzazioneModal()" style="background:none;border:none;font-size:22px;cursor:pointer;color:#6b7280;">×</button>
                </div>
                <div id="rateizzazioneLeadInfo" style="font-size:13px;color:#4b5563;margin-bottom:16px;"></div>

                <!-- Sezione esistente (visualizzazione rate) -->
                <div id="rateizzazioneExisting" style="display:none;margin-bottom:16px;overflow-x:auto;"></div>

                <!-- Sezione configurazione nuove rate -->
                <div id="rateizzazioneForm" style="overflow-x:hidden;">
                  <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px;">
                    <div>
                      <label style="font-size:12px;font-weight:600;color:#374151;">Numero di rate *</label>
                      <input type="number" id="rateNum" min="2" max="12" value="2"
                             oninput="generaRigheRate()"
                             style="width:100%;margin-top:4px;padding:8px 10px;border:1px solid #d1d5db;border-radius:8px;font-size:14px;">
                    </div>
                    <div>
                      <label style="font-size:12px;font-weight:600;color:#374151;">Intervallo tra rate (mesi)</label>
                      <input type="number" id="rateIntervallo" min="1" max="12" value="1"
                             oninput="generaRigheRate()"
                             style="width:100%;margin-top:4px;padding:8px 10px;border:1px solid #d1d5db;border-radius:8px;font-size:14px;">
                    </div>
                  </div>

                  <!-- Tabella rate generata dinamicamente -->
                  <div style="overflow-x:auto;margin-bottom:16px;">
                    <table style="width:100%;border-collapse:collapse;font-size:13px;" id="rateTable">
                      <thead>
                        <tr style="background:#f9fafb;color:#6b7280;font-size:11px;text-transform:uppercase;">
                          <th style="padding:8px 10px;text-align:left;">Rata</th>
                          <th style="padding:8px 10px;text-align:left;">Importo (€)</th>
                          <th style="padding:8px 10px;text-align:left;">Scadenza</th>
                          <th style="padding:8px 10px;text-align:left;">Note</th>
                        </tr>
                      </thead>
                      <tbody id="rateTableBody"></tbody>
                    </table>
                  </div>
                  <div id="rateTotaleInfo" style="font-size:12px;color:#6b7280;margin-bottom:16px;"></div>

                  <!-- Clausola Riserva di Dominio -->
                  <div style="background:#fff7ed;border:2px solid #fed7aa;border-radius:10px;padding:14px;margin-bottom:16px;">
                    <div style="display:flex;align-items:flex-start;gap:10px;">
                      <input type="checkbox" id="riservaCheckbox" checked style="margin-top:2px;width:16px;height:16px;accent-color:#f97316;">
                      <div>
                        <div style="font-size:13px;font-weight:700;color:#c2410c;">🔒 Clausola Riserva di Dominio</div>
                        <div style="font-size:11px;color:#92400e;margin-top:4px;line-height:1.5;">
                          La proprietà del dispositivo resterà di Medica GB S.r.l. fino al completo pagamento dell'ultima rata.
                          La clausola verrà inserita automaticamente nel contratto e nella fattura proforma.
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Note rateizzazione -->
                  <div style="margin-bottom:20px;">
                    <label style="font-size:12px;font-weight:600;color:#374151;">Note interne (opzionale)</label>
                    <textarea id="rateizzazioneNoteInput" rows="2" placeholder="Motivazione della rateizzazione..."
                              style="width:100%;margin-top:4px;padding:8px 10px;border:1px solid #d1d5db;border-radius:8px;font-size:13px;resize:vertical;"></textarea>
                  </div>
                </div>

                <!-- Footer pulsanti -->
                <div style="display:flex;gap:10px;justify-content:flex-end;border-top:1px solid #e5e7eb;padding-top:16px;">
                  <button onclick="closeRateizzazioneModal()"
                          style="padding:8px 16px;background:#f3f4f6;color:#374151;font-size:14px;font-weight:500;border-radius:8px;border:1px solid #d1d5db;cursor:pointer;"
                          onmouseover="this.style.background='#e5e7eb'" onmouseout="this.style.background='#f3f4f6'">
                    Annulla
                  </button>
                  <button id="rateizzazioneDelBtn" onclick="deleteRateizzazione()"
                          style="display:none;padding:8px 16px;background:#ef4444;color:#fff;font-size:14px;font-weight:600;border-radius:8px;border:none;cursor:pointer;"
                          onmouseover="this.style.background='#dc2626'" onmouseout="this.style.background='#ef4444'">
                    🗑 Rimuovi Piano
                  </button>
                  <button id="rateizzazioneSalvaBtn" onclick="salvaRateizzazione()"
                          style="padding:8px 18px;background:#6366f1;color:#ffffff;font-size:14px;font-weight:600;border-radius:8px;border:none;cursor:pointer;box-shadow:0 1px 3px rgba(0,0,0,.15);"
                          onmouseover="this.style.background='#4f46e5'" onmouseout="this.style.background='#6366f1'">
                    💾 Salva Piano Rate
                  </button>
                </div>
              </div>
            </div>\`;
            document.body.insertAdjacentHTML('beforeend', html);
        })();

        let _rateizzazioneLeadId  = null;
        let _rateizzazionePrezzo  = 0;

        async function openRateizzazioneModal(leadId, nome, prezzo, isRateizzato) {
            _rateizzazioneLeadId = leadId;
            _rateizzazionePrezzo = prezzo || 0;

            // Info lead
            document.getElementById('rateizzazioneLeadInfo').innerHTML =
                \`<strong>Lead:</strong> \${escapeHtml(nome || leadId)} &nbsp;|&nbsp; <strong>Importo totale:</strong> <span style="color:#6366f1;font-weight:700;">€\${_rateizzazionePrezzo}</span>\`;

            const modal = document.getElementById('rateizzazioneModal');
            modal.style.display = 'flex';

            // Se già rateizzato: carica piano esistente
            const existingEl  = document.getElementById('rateizzazioneExisting');
            const formEl      = document.getElementById('rateizzazioneForm');
            const delBtn      = document.getElementById('rateizzazioneDelBtn');

            existingEl.style.display = 'none';
            existingEl.innerHTML     = '';
            // Reset sempre: form visibile di default solo se NON rateizzato
            formEl.style.display = isRateizzato ? 'none' : 'block';
            const salvaBtn = document.getElementById('rateizzazioneSalvaBtn');
            if (salvaBtn) salvaBtn.style.display = isRateizzato ? 'none' : 'inline-block';

            if (isRateizzato) {
                delBtn.style.display = 'inline-block';
                try {
                    const res = await fetch('/api/leads/' + leadId + '/rateizzazione', { credentials: 'include' });
                    const data = await res.json();
                    if (data.success) {
                        // ── CASO A: rate effettive già create dalla prefattura ─────────────────
                        if (data.rate && data.rate.length > 0) {
                            const statusColors = { PAGATA:'#16a34a', ATTESA:'#d97706', SCADUTA:'#dc2626', ANNULLATA:'#6b7280' };
                            const righe = data.rate.map(r => {
                                const sc  = statusColors[r.status] || '#6b7280';
                                const sel = ['ATTESA','PAGATA','SCADUTA','ANNULLATA'].map(s =>
                                    \`<option value="\${s}" \${r.status===s?'selected':''}> \${s}</option>\`).join('');
                                return \`<tr style="border-bottom:1px solid #f3f4f6;">
                                    <td style="padding:5px 10px;font-weight:600;white-space:nowrap;">Rata \${r.numero_rata}</td>
                                    <td style="padding:5px 10px;text-align:right;white-space:nowrap;">€\${Number(r.importo).toFixed(2)}</td>
                                    <td style="padding:5px 10px;white-space:nowrap;">\${r.data_scadenza ? r.data_scadenza.substring(0,10) : '—'}</td>
                                    <td style="padding:5px 10px;white-space:nowrap;">
                                        <select onchange="aggiornaStato(\${r.id},'\${leadId}',this.value)"
                                                style="font-size:11px;padding:3px 6px;border:1px solid #d1d5db;border-radius:6px;color:\${sc};font-weight:600;min-width:90px;">
                                            \${sel}
                                        </select>
                                    </td>
                                    <td style="padding:5px 10px;font-size:11px;color:#6b7280;white-space:nowrap;max-width:100px;overflow:hidden;text-overflow:ellipsis;">\${r.riferimento||r.note||''}</td>
                                </tr>\`;
                            }).join('');
                            existingEl.innerHTML = \`
                                <div style="background:#eef2ff;border:1px solid #a5b4fc;border-radius:10px;padding:12px;margin-bottom:12px;">
                                  <div style="font-size:13px;font-weight:700;color:#4338ca;margin-bottom:8px;">
                                    📋 Piano attuale &nbsp;·&nbsp; Pagate: \${data.rate_pagate}/\${data.rate_totali} &nbsp;·&nbsp; Saldo: €\${data.totale_pagato.toFixed(2)}/€\${data.totale_rate.toFixed(2)}
                                    \${data.riserva_dominio ? '<span style="margin-left:8px;font-size:11px;background:#fed7aa;color:#92400e;padding:2px 7px;border-radius:9999px;">🔒 Riserva di Dominio</span>' : ''}
                                    \${data.rateizzazione_saldo ? '<span style="margin-left:8px;font-size:11px;background:#dcfce7;color:#166534;padding:2px 7px;border-radius:9999px;">✅ SALDATO</span>' : ''}
                                  </div>
                                  <div style="overflow-x:auto;-webkit-overflow-scrolling:touch;">
                                  <table style="width:max-content;min-width:100%;font-size:12px;border-collapse:collapse;table-layout:auto;">
                                    <thead><tr style="background:#e0e7ff;font-size:10px;text-transform:uppercase;color:#4338ca;">
                                      <th style="padding:5px 10px;text-align:left;white-space:nowrap;">Rata</th>
                                      <th style="padding:5px 10px;text-align:right;white-space:nowrap;">Importo</th>
                                      <th style="padding:5px 10px;text-align:left;white-space:nowrap;">Scadenza</th>
                                      <th style="padding:5px 10px;text-align:left;white-space:nowrap;">Stato</th>
                                      <th style="padding:5px 10px;text-align:left;white-space:nowrap;">Rif.</th>
                                    </tr></thead>
                                    <tbody>\${righe}</tbody>
                                  </table>
                                  </div>
                                </div>
                                <div style="margin-top:10px;">
                                  <button onclick="(function(){var f=document.getElementById('rateizzazioneForm');var s=document.getElementById('rateizzazioneSalvaBtn');var vis=f.style.display==='none';f.style.display=vis?'block':'none';if(s)s.style.display=vis?'inline-block':'none';})()"
                                    style="font-size:12px;color:#6366f1;background:none;border:none;cursor:pointer;padding:4px 0;text-decoration:underline;">
                                    ✏️ Modifica / Sostituisci piano
                                  </button>
                                </div>\`;
                            existingEl.style.display = 'block';
                            formEl.style.display = 'none';

                        // ── CASO B: piano indicativo salvato, prefattura non ancora generata ──
                        } else if (data.piano_in_attesa_prefattura && data.piano_indicativo && data.piano_indicativo.length > 0) {
                            const righeIndicative = data.piano_indicativo.map(r =>
                                \`<tr style="border-bottom:1px solid #f3f4f6;">
                                    <td style="padding:5px 10px;font-weight:600;white-space:nowrap;">Rata \${r.numero_rata}</td>
                                    <td style="padding:5px 10px;text-align:right;white-space:nowrap;">€\${Number(r.importo).toFixed(2)}</td>
                                    <td style="padding:5px 10px;white-space:nowrap;">\${r.data_scadenza ? r.data_scadenza.substring(0,10) : '—'}</td>
                                    <td style="padding:5px 10px;font-size:11px;color:#6b7280;" colspan="2">\${r.note||''}</td>
                                </tr>\`
                            ).join('');
                            existingEl.innerHTML = \`
                                <div style="background:#fefce8;border:1px solid #fde68a;border-radius:10px;padding:12px;margin-bottom:12px;">
                                  <div style="font-size:13px;font-weight:700;color:#92400e;margin-bottom:8px;">
                                    ⏳ Piano indicativo salvato — in attesa della prefattura
                                    \${data.riserva_dominio ? '<span style="margin-left:8px;font-size:11px;background:#fed7aa;color:#92400e;padding:2px 7px;border-radius:9999px;">🔒 Riserva di Dominio</span>' : ''}
                                  </div>
                                  <p style="font-size:11px;color:#78350f;margin:0 0 8px;">Le rate effettive verranno create automaticamente quando si genera la prefattura dal DDT.</p>
                                  <div style="overflow-x:auto;-webkit-overflow-scrolling:touch;">
                                  <table style="width:max-content;min-width:100%;font-size:12px;border-collapse:collapse;table-layout:auto;">
                                    <thead><tr style="background:#fef9c3;font-size:10px;text-transform:uppercase;color:#92400e;">
                                      <th style="padding:5px 10px;text-align:left;white-space:nowrap;">Rata</th>
                                      <th style="padding:5px 10px;text-align:right;white-space:nowrap;">Importo</th>
                                      <th style="padding:5px 10px;text-align:left;white-space:nowrap;">Scadenza pianif.</th>
                                      <th style="padding:5px 10px;text-align:left;white-space:nowrap;" colspan="2">Note</th>
                                    </tr></thead>
                                    <tbody>\${righeIndicative}</tbody>
                                  </table>
                                  </div>
                                </div>
                                <div style="margin-top:10px;">
                                  <button onclick="(function(){var f=document.getElementById('rateizzazioneForm');var s=document.getElementById('rateizzazioneSalvaBtn');var vis=f.style.display==='none';f.style.display=vis?'block':'none';if(s)s.style.display=vis?'inline-block':'none';})()"
                                    style="font-size:12px;color:#6366f1;background:none;border:none;cursor:pointer;padding:4px 0;text-decoration:underline;">
                                    ✏️ Modifica piano indicativo
                                  </button>
                                </div>\`;
                            existingEl.style.display = 'block';
                            formEl.style.display = 'none';
                        }
                    }
                } catch(e) { /* ignora */ }
            } else {
                delBtn.style.display = 'none';
                formEl.style.display = 'block';
            }

            // Pre-popola le rate con importo equo
            generaRigheRate();
        }

        function generaRigheRate() {
            const n          = parseInt(document.getElementById('rateNum').value) || 2;
            const intervallo = parseInt(document.getElementById('rateIntervallo').value) || 1;
            const totale     = _rateizzazionePrezzo || 0;
            const base       = totale > 0 ? Math.floor((totale / n) * 100) / 100 : 0;
            const resto      = totale > 0 ? Math.round((totale - base * n) * 100) / 100 : 0;
            const oggi       = new Date();
            const tbody      = document.getElementById('rateTableBody');
            let html = '';
            for (let i = 1; i <= n; i++) {
                const importo = i === n ? (base + resto).toFixed(2) : base.toFixed(2);
                const scad    = new Date(oggi);
                scad.setMonth(scad.getMonth() + (i - 1) * intervallo);
                const scadStr = scad.toISOString().substring(0, 10);
                html += \`<tr style="border-bottom:1px solid #f3f4f6;">
                    <td style="padding:6px 8px;font-weight:600;color:#4338ca;">Rata \${i}</td>
                    <td style="padding:6px 8px;">
                        <input type="number" step="0.01" min="0" id="rataImporto_\${i}" value="\${importo}"
                               style="width:90px;padding:4px 8px;border:1px solid #d1d5db;border-radius:6px;font-size:13px;">
                    </td>
                    <td style="padding:6px 8px;">
                        <input type="date" id="rataScadenza_\${i}" value="\${scadStr}"
                               style="padding:4px 8px;border:1px solid #d1d5db;border-radius:6px;font-size:13px;">
                    </td>
                    <td style="padding:6px 8px;">
                        <input type="text" id="rataNote_\${i}" placeholder="facoltativo"
                               style="width:120px;padding:4px 8px;border:1px solid #d1d5db;border-radius:6px;font-size:12px;">
                    </td>
                </tr>\`;
            }
            tbody.innerHTML = html;
            const somma = totale > 0 ? \`— totale: €\${totale}\` : '';
            document.getElementById('rateTotaleInfo').textContent =
                \`\${n} rate da €\${base.toFixed(2)} (ultima €\${(base+resto).toFixed(2)}) \${somma}\`;
        }

        async function aggiornaStato(rataId, leadId, newStatus) {
            const metodo = newStatus === 'PAGATA' ? prompt('Metodo pagamento (BONIFICO / STRIPE / CONTANTI):') : null;
            const rif    = newStatus === 'PAGATA' ? prompt('Riferimento (CRO/causale, facoltativo):') : null;
            try {
                const res = await fetch('/api/leads/' + leadId + '/rate/' + rataId, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                    body: JSON.stringify({ status: newStatus, metodo_pagamento: metodo, riferimento: rif })
                });
                const data = await res.json();
                if (data.success) {
                    if (data.saldato) alert('✅ Piano SALDATO completamente!');
                    else alert('✅ Stata aggiornata a ' + newStatus);
                    closeRateizzazioneModal();
                    loadLeadsData();
                } else {
                    alert('❌ Errore: ' + (data.error || 'sconosciuto'));
                }
            } catch(e) { alert('❌ ' + e.message); }
        }

        async function salvaRateizzazione() {
            const n   = parseInt(document.getElementById('rateNum').value) || 2;
            const rate = [];
            for (let i = 1; i <= n; i++) {
                const importo = parseFloat(document.getElementById('rataImporto_' + i)?.value);
                const scad    = document.getElementById('rataScadenza_' + i)?.value;
                const note    = document.getElementById('rataNote_' + i)?.value || '';
                if (!importo || !scad) { alert('Compila importo e scadenza per tutte le rate.'); return; }
                rate.push({ numero_rata: i, importo, data_scadenza: scad, note });
            }
            const riserva = document.getElementById('riservaCheckbox').checked;
            const noteRat = document.getElementById('rateizzazioneNoteInput').value;
            try {
                const res = await fetch('/api/leads/' + _rateizzazioneLeadId + '/rateizzazione', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                    body: JSON.stringify({ rate, riserva_dominio: riserva, note_rateizzazione: noteRat })
                });
                const data = await res.json();
                if (data.success) {
                    alert('\u2705 ' + data.message + (riserva ? "\\n\uD83D\uDD12 Clausola Riserva di Dominio attiva" : ''));
                    closeRateizzazioneModal();
                    loadLeadsData();
                } else {
                    alert('\u274C Errore: ' + (data.error || 'sconosciuto'));
                }
            } catch(e) { alert('\u274C ' + e.message); }
        }

        async function deleteRateizzazione() {
            if (!confirm('Rimuovere il piano rateizzazione (le rate già pagate non vengono cancellate)?')) return;
            try {
                const res = await fetch('/api/leads/' + _rateizzazioneLeadId + '/rateizzazione', {
                    method: 'DELETE', credentials: 'include'
                });
                const data = await res.json();
                if (data.success) {
                    alert('✅ Piano rateizzazione rimosso');
                    closeRateizzazioneModal();
                    loadLeadsData();
                } else {
                    alert('❌ ' + (data.error || 'Errore'));
                }
            } catch(e) { alert('❌ ' + e.message); }
        }

        function closeRateizzazioneModal() {
            const m = document.getElementById('rateizzazioneModal');
            if (m) m.style.display = 'none';
        }

        // ============================================
        // CRUD FUNCTIONS - VIEW, EDIT, DELETE LEAD
        // ============================================
        
        function viewLead(leadId) {
            const lead = allLeads.find(l => l.id === leadId);
            if (!lead) {
                alert('❌ Lead non trovato');
                return;
            }
            
            // Mostra servizio e piano dal DB (se esistono i campi)
            // NOTA: tipoServizio contiene il SERVIZIO, non il piano!
            const servizio = lead.servizio || lead.tipoServizio || 'eCura PRO';
            const piano = lead.piano || 'BASE';  // Piano estratto dalle note durante migration
            
            document.getElementById('viewLeadId').textContent = lead.id;
            document.getElementById('viewNome').textContent = lead.nomeRichiedente || '-';
            document.getElementById('viewCognome').textContent = lead.cognomeRichiedente || '-';
            document.getElementById('viewEmail').textContent = lead.email || lead.email || '-';
            document.getElementById('viewTelefono').textContent = lead.telefono || lead.telefono || '-';
            document.getElementById('viewServizio').textContent = servizio;
            document.getElementById('viewPiano').textContent = piano;
            document.getElementById('viewNote').textContent = lead.note || '-';
            document.getElementById('viewData').textContent = new Date(lead.created_at).toLocaleDateString('it-IT');
            document.getElementById('viewCM').textContent = lead.cm || 'Nessuno';

            // ── IVA: mostra stato e configura toggle (esente 0% > agevolata 4% > standard 22%) ──
            const ivaEsente    = lead.iva_esente    == 1 || lead.iva_esente    === true;
            const ivaAgevolata = !ivaEsente && (lead.iva_agevolata == 1 || lead.iva_agevolata === true);
            const ivaEl = document.getElementById('viewIvaAgevolata');
            const ivaBtn = document.getElementById('toggleIvaBtn');
            const ivaEsenteBtn = document.getElementById('toggleIvaEsenteBtn');
            if (ivaEl) {
                if (ivaEsente) {
                    ivaEl.innerHTML = '<span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-800 border border-green-300">🏥 IVA 0% — Esente art. 10 n. 18 d.P.R. 633/1972 ATTIVA</span>';
                } else if (ivaAgevolata) {
                    ivaEl.innerHTML = '<span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800 border border-blue-300">⚕️ IVA 4% — Legge 104 (disabilità 100%) ATTIVA</span>';
                } else {
                    ivaEl.innerHTML = '<span class="inline-flex items-center px-3 py-1 rounded-full text-xs bg-gray-100 text-gray-600 border border-gray-200">IVA 22% standard</span>';
                }
            }
            if (ivaBtn) {
                ivaBtn.textContent = ivaAgevolata ? '🔄 Ripristina IVA 22%' : '⚕️ Attiva IVA 4% Legge 104';
                ivaBtn.className = ivaAgevolata
                    ? 'px-4 py-2 bg-gray-500 text-white text-sm rounded-lg hover:bg-gray-600 transition font-medium'
                    : 'px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition font-medium';
                ivaBtn.onclick = () => toggleIvaAgevolata(lead.id, !ivaAgevolata);
            }
            if (ivaEsenteBtn) {
                ivaEsenteBtn.textContent = ivaEsente ? '🔄 Rimuovi Esenzione IVA' : '🏥 Attiva Esenzione IVA (0%)';
                ivaEsenteBtn.className = ivaEsente
                    ? 'px-4 py-2 bg-gray-500 text-white text-sm rounded-lg hover:bg-gray-600 transition font-medium'
                    : 'px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition font-medium';
                ivaEsenteBtn.onclick = () => toggleIvaEsente(lead.id, !ivaEsente);
            }

            // ── Indirizzo spedizione dispositivo ──────────────────────────
            const spedizione = lead.indirizzo_spedizione || 'assistito';
            const spedEl  = document.getElementById('viewSpedizione');
            const spedBtn = document.getElementById('toggleSpedizioneBtn');
            if (spedEl) {
                if (spedizione === 'richiedente') {
                    spedEl.innerHTML = '<span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-orange-100 text-orange-800 border border-orange-300">📦 Spedizione → Richiedente/Lead</span>';
                } else if (spedizione === 'custom') {
                    const addr = [lead.sped_indirizzo, lead.sped_cap, lead.sped_citta, lead.sped_provincia ? \`(\${lead.sped_provincia})\` : ''].filter(Boolean).join(' ');
                    const nome = lead.sped_nome ? \`<strong>\${lead.sped_nome}</strong> — \` : '';
                    spedEl.innerHTML = \`<span class="inline-flex flex-wrap items-center px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-800 border border-purple-300">📦 Spedizione → Indirizzo personalizzato: \${nome}\${addr || '(indirizzo non compilato)'}</span>\`;
                } else {
                    spedEl.innerHTML = '<span class="inline-flex items-center px-3 py-1 rounded-full text-xs bg-gray-100 text-gray-600 border border-gray-200">📦 Spedizione → Assistito (default)</span>';
                }
            }
            if (spedBtn) {
                if (spedizione === 'assistito') {
                    spedBtn.textContent = '✏️ Cambia indirizzo spedizione';
                    spedBtn.className = 'px-3 py-1 bg-orange-600 text-white text-xs rounded-lg hover:bg-orange-700 transition font-medium whitespace-nowrap';
                } else {
                    spedBtn.textContent = '🔄 Ripristina → Assistito';
                    spedBtn.className = 'px-3 py-1 bg-gray-500 text-white text-xs rounded-lg hover:bg-gray-600 transition font-medium whitespace-nowrap';
                }
                spedBtn.onclick = () => openSpedModal(lead);
            }

            // Carica lo storico interazioni e gli assistiti aggiuntivi
            loadInteractions(leadId);
            loadLeadAssistiti(leadId);
            loadRimborsi(leadId);
            
            openModal('viewLeadModal');
        }

        // ── Pagamento e rimborso carta ──────────────────────────────────────────
        function eurCents(c) {
            const n = Math.round(Number(c) || 0);
            return '€ ' + String(Math.floor(n / 100)).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '.') + ',' + String(n % 100).padStart(2, '0');
        }

        async function loadRimborsi(leadId) {
            const box = document.getElementById('rimborsiBox');
            if (!box) return;
            box.innerHTML = '<p class="text-gray-400 text-xs text-center py-2">Caricamento...</p>';
            try {
                const res = await fetch('/api/leads/' + encodeURIComponent(leadId) + '/rimborsi', { credentials: 'include' });
                const data = await res.json();
                if (!data.success) { box.innerHTML = '<p class="text-red-500 text-xs">Impossibile caricare lo stato pagamenti</p>'; return; }
                const list = (data.proforma || []).filter(p => ['PAID', 'REFUNDED', 'PARTIALLY_REFUNDED'].includes(String(p.status || '').toUpperCase()));
                if (!list.length) { box.innerHTML = '<p class="text-gray-400 text-xs text-center py-2">Nessun pagamento registrato per questo lead</p>'; return; }
                box.innerHTML = list.map(function (p) {
                    const st = String(p.status || '').toUpperCase();
                    const badge = st === 'REFUNDED' ? 'bg-red-100 text-red-700' : st === 'PARTIALLY_REFUNDED' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700';
                    const label = st === 'REFUNDED' ? 'RIMBORSATA' : st === 'PARTIALLY_REFUNDED' ? 'RIMBORSO PARZIALE' : 'PAGATA';
                    let h = '<div class="border rounded-lg p-3 bg-gray-50 text-xs" data-proforma="' + escapeHtml(String(p.id)) + '">';
                    h += '<div class="flex justify-between items-center mb-1"><span class="font-semibold">Proforma ' + escapeHtml(p.numero_proforma || '-') + '</span>';
                    h += '<span class="px-2 py-0.5 rounded-full font-semibold ' + badge + '">' + label + '</span></div>';
                    h += '<div class="text-gray-600">Metodo: ' + (p.pagata_con_carta ? 'Carta (Stripe)' : 'Bonifico') + '</div>';
                    if (p.refunded_amount_cents) h += '<div class="text-gray-600">Rimborsato: <strong>' + eurCents(p.refunded_amount_cents) + '</strong>' + (p.refunded_at ? ' il ' + escapeHtml(String(p.refunded_at)) : '') + '</div>';
                    if (p.refund_reason) h += '<div class="text-gray-600">Motivazione: ' + escapeHtml(p.refund_reason) + '</div>';
                    (p.rimborsi || []).forEach(function (r) {
                        const bon = r.origine === 'manuale_bonifico';
                        h += '<div class="text-gray-600">' + (bon ? 'Rimborso bonifico (registrato a mano)' : 'Refund Stripe') + ': <span class="font-mono">' + escapeHtml(r.refund_id) + '</span> - ' + eurCents(r.importo_cents) + ' (' + escapeHtml(bon ? 'manuale bonifico' : (r.origine === 'crm' ? 'da CRM' : 'da Dashboard Stripe')) + (r.operatore ? ', ' + escapeHtml(r.operatore) : '') + ')</div>';
                    });
                    if (p.rimborsabile) {
                        h += '<div class="mt-2 pt-2 border-t">';
                        h += '<label class="block text-gray-700 font-medium mb-1">Motivazione del rimborso (obbligatoria)</label>';
                        h += '<input type="text" maxlength="500" class="rimb-motivo w-full border border-gray-300 rounded px-2 py-1 mb-2" placeholder="Es. cliente non soddisfatto entro 30 giorni">';
                        h += '<label class="block text-gray-700 font-medium mb-1">Importo in euro (vuoto = rimborso totale)</label>';
                        h += '<input type="text" inputmode="decimal" class="rimb-importo w-32 border border-gray-300 rounded px-2 py-1 mb-2" placeholder="es. 150,00"> ';
                        h += '<button type="button" onclick="rimborsaProforma(\\'' + escapeHtml(String(p.id)) + '\\', \\'' + escapeHtml(String(leadId)) + '\\', this)" class="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 font-medium">↩️ Rimborsa</button>';
                        h += '</div>';
                    }
                    if (p.rimborsabile_bonifico) {
                        h += '<div class="mt-2 pt-2 border-t">';
                        h += '<div class="text-gray-500 mb-1">Pagamento con bonifico: qui si registra soltanto il rimborso già fatto a mano (importo totale, nessuna operazione su Stripe, nessuna email al cliente).</div>';
                        h += '<label class="block text-gray-700 font-medium mb-1">Motivazione (obbligatoria)</label>';
                        h += '<input type="text" maxlength="500" class="rimb-motivo w-full border border-gray-300 rounded px-2 py-1 mb-2" placeholder="Es. cliente non soddisfatto entro 30 giorni">';
                        h += '<label class="block text-gray-700 font-medium mb-1">Data del bonifico di ritorno (facoltativa)</label>';
                        h += '<input type="date" class="rimb-data border border-gray-300 rounded px-2 py-1 mb-2"> ';
                        h += '<button type="button" onclick="registraRimborsoBonifico(\\'' + escapeHtml(String(p.id)) + '\\', \\'' + escapeHtml(String(leadId)) + '\\', this)" class="px-3 py-1 bg-orange-600 text-white rounded hover:bg-orange-700 font-medium">📝 Registra rimborso bonifico</button>';
                        h += '</div>';
                    }
                    return h + '</div>';
                }).join('');
            } catch (e) {
                box.innerHTML = '<p class="text-red-500 text-xs">Errore: ' + escapeHtml(String(e && e.message || e)) + '</p>';
            }
        }

        async function registraRimborsoBonifico(proformaId, leadId, btn) {
            const card = btn.closest('[data-proforma]');
            const motivo = (card.querySelector('.rimb-motivo').value || '').trim();
            const dataB = (card.querySelector('.rimb-data').value || '').trim();
            if (!motivo) { alert('Inserisci la motivazione del rimborso.'); return; }
            // una sola conferma (nessun denaro si muove da qui: si registra un rimborso già fatto)
            if (!confirm('Registrare il rimborso TOTALE via bonifico?\\n\\nMotivazione: ' + motivo + '\\nData bonifico: ' + (dataB || 'oggi') + '\\n\\nProforma, pagamento e lead passano a RIMBORSATO.')) return;
            btn.disabled = true; btn.textContent = 'Registrazione...';
            try {
                const body = { motivazione: motivo };
                if (dataB) body.data_bonifico = dataB;
                const res = await fetch('/api/proforma/' + encodeURIComponent(proformaId) + '/manual-refund', {
                    method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
                });
                const data = await res.json();
                if (!res.ok || !data.success) { alert('❌ Registrazione non eseguita: ' + (data.error || ('HTTP ' + res.status))); }
                else { alert((data.giaRimborsato ? 'ℹ️ Rimborso già registrato in precedenza.' : '✅ ' + data.message) + ' Riferimento: ' + ((data.proforma && data.proforma.refund_id) || data.refund_id || '')); }
            } catch (e) {
                alert('❌ Errore di comunicazione: ' + (e && e.message || e));
            }
            loadRimborsi(leadId);
            if (typeof loadLeadsData === 'function') { try { loadLeadsData(); } catch (_) {} }
        }

        async function rimborsaProforma(proformaId, leadId, btn) {
            const card = btn.closest('[data-proforma]');
            const motivo = (card.querySelector('.rimb-motivo').value || '').trim();
            const importoTxt = (card.querySelector('.rimb-importo').value || '').trim();
            if (!motivo) { alert('Inserisci la motivazione del rimborso.'); return; }
            let importoCents;
            if (importoTxt) {
                const euro = Number(importoTxt.replace(/\\./g, '').replace(',', '.'));
                if (!isFinite(euro) || euro <= 0) { alert('Importo non valido.'); return; }
                importoCents = Math.round(euro * 100);
            }
            const quanto = importoCents ? eurCents(importoCents) : "tutto l importo pagato";
            // doppia conferma: l'operazione e' irreversibile
            if (!confirm('Stai per rimborsare ' + quanto + ' sulla carta del cliente.\\n\\nOperazione IRREVERSIBILE. Procedere?')) return;
            if (!confirm('CONFERMA FINALE: rimborso di ' + quanto + '.\\nMotivazione: ' + motivo + '\\n\\nConfermi definitivamente?')) return;
            btn.disabled = true; btn.textContent = 'Rimborso in corso...';
            try {
                const body = { motivazione: motivo };
                if (importoCents) body.importo = importoCents;
                const res = await fetch('/api/proforma/' + encodeURIComponent(proformaId) + '/refund', {
                    method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
                });
                const data = await res.json();
                if (!res.ok || !data.success) { alert('❌ Rimborso non eseguito: ' + (data.error || ('HTTP ' + res.status))); }
                else {
                    const id = data.refund && data.refund.id ? data.refund.id : (data.proforma && data.proforma.refund_id) || '';
                    alert((data.giaRimborsato ? 'ℹ️ Rimborso già presente su Stripe. ' : '✅ ' + data.message + '. ') + 'Refund Stripe: ' + id);
                }
            } catch (e) {
                alert('❌ Errore di comunicazione: ' + (e && e.message || e));
            }
            // la scheda mostra lo stato aggiornato e il refund id
            loadRimborsi(leadId);
            if (typeof loadLeadsData === 'function') { try { loadLeadsData(); } catch (_) {} }
        }

        async function toggleIvaAgevolata(leadId, attiva) {
            try {
                const response = await fetch(\`/api/leads/\${leadId}/iva-agevolata\`, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ iva_agevolata: attiva ? 1 : 0 })
                });
                const data = await response.json();
                if (data.success) {
                    // Aggiorna il lead in memoria
                    const lead = allLeads.find(l => l.id === leadId);
                    if (lead) lead.iva_agevolata = attiva ? 1 : 0;
                    // Riapri il modal aggiornato
                    viewLead(leadId);
                    showToast(attiva ? '✅ IVA 4% Legge 104 attivata' : '✅ IVA ripristinata al 22%', 'success');
                } else {
                    showToast('❌ Errore aggiornamento IVA: ' + (data.error || 'Errore sconosciuto'), 'error');
                }
            } catch (e) {
                showToast('❌ Errore di rete: ' + e.message, 'error');
            }
        }

        async function toggleIvaEsente(leadId, attiva) {
            try {
                const response = await fetch(\`/api/leads/\${leadId}/iva-esente\`, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ iva_esente: attiva ? 1 : 0 })
                });
                const data = await response.json();
                if (data.success) {
                    // Aggiorna il lead in memoria
                    const lead = allLeads.find(l => l.id === leadId);
                    if (lead) {
                        lead.iva_esente = attiva ? 1 : 0;
                        // Attivando esente, disattiva agevolata (come fa il server)
                        if (attiva) lead.iva_agevolata = 0;
                    }
                    // Riapri il modal aggiornato
                    viewLead(leadId);
                    showToast(attiva ? '✅ Esenzione IVA 0% (art. 10 n. 18) attivata' : '✅ Esenzione IVA rimossa — IVA ripristinata al 22%', 'success');
                } else {
                    showToast('❌ Errore aggiornamento esenzione IVA: ' + (data.error || 'Errore sconosciuto'), 'error');
                }
            } catch (e) {
                showToast('❌ Errore di rete: ' + e.message, 'error');
            }
        }

        async function toggleIndirizzaSpedizione(leadId, nuovoValore, extraData = {}) {
            try {
                const response = await fetch(\`/api/leads/\${leadId}/indirizzo-spedizione\`, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ indirizzo_spedizione: nuovoValore, ...extraData })
                });
                const data = await response.json();
                if (data.success) {
                    // Aggiorna il lead in memoria
                    const lead = allLeads.find(l => l.id === leadId);
                    if (lead) {
                        lead.indirizzo_spedizione = nuovoValore;
                        if (nuovoValore === 'custom') {
                            lead.sped_nome      = extraData.sped_nome      || null;
                            lead.sped_indirizzo = extraData.sped_indirizzo || null;
                            lead.sped_cap       = extraData.sped_cap       || null;
                            lead.sped_citta     = extraData.sped_citta     || null;
                            lead.sped_provincia = extraData.sped_provincia || null;
                        }
                    }
                    // Riapri il modal aggiornato
                    viewLead(leadId);
                    const msg = nuovoValore === 'richiedente'
                        ? "✅ Spedizione → Richiedente/Lead"
                        : nuovoValore === 'custom'
                          ? "✅ Spedizione → Indirizzo personalizzato salvato"
                          : "✅ Spedizione → Assistito (default)";
                    showToast(msg, 'success');
                } else {
                    showToast('❌ Errore aggiornamento spedizione: ' + (data.error || 'Errore sconosciuto'), 'error');
                }
            } catch (e) {
                showToast('❌ Errore di rete: ' + e.message, 'error');
            }
        }

        function openSpedModal(lead) {
            // Popola il mini-modal spedizione con i dati attuali del lead
            document.getElementById('spedLeadId').value        = lead.id;
            document.getElementById('spedModalNome').value     = lead.sped_nome      || '';
            document.getElementById('spedModalIndirizzo').value= lead.sped_indirizzo || '';
            document.getElementById('spedModalCap').value      = lead.sped_cap       || '';
            document.getElementById('spedModalCitta').value    = lead.sped_citta     || '';
            document.getElementById('spedModalProvincia').value= lead.sped_provincia || '';
            document.getElementById('spedModalNazione').value  = lead.sped_nazione   || 'Italia';
            // Pre-seleziona l'opzione attuale
            const cur = lead.indirizzo_spedizione || 'assistito';
            document.querySelectorAll('input[name="spedScelta"]').forEach(r => {
                r.checked = (r.value === cur);
            });
            toggleSpedCustomFields();
            openModal('spedModal');
        }

        function toggleSpedCustomFields() {
            const sel = document.querySelector('input[name="spedScelta"]:checked')?.value;
            const customDiv = document.getElementById('spedCustomFields');
            if (customDiv) customDiv.classList.toggle('hidden', sel !== 'custom');
        }

        async function saveSpedizione() {
            const leadId = document.getElementById('spedLeadId').value;
            const scelta = document.querySelector('input[name="spedScelta"]:checked')?.value || 'assistito';
            const extraData = scelta === 'custom' ? {
                sped_nome:      document.getElementById('spedModalNome').value.trim(),
                sped_indirizzo: document.getElementById('spedModalIndirizzo').value.trim(),
                sped_cap:       document.getElementById('spedModalCap').value.trim(),
                sped_citta:     document.getElementById('spedModalCitta').value.trim(),
                sped_provincia: document.getElementById('spedModalProvincia').value.trim().toUpperCase(),
                sped_nazione:   document.getElementById('spedModalNazione').value.trim() || 'Italia',
            } : {};
            closeModal('spedModal');
            await toggleIndirizzaSpedizione(leadId, scelta, extraData);
        }

        // ═══════════════════════════════════════════════════════════════
        // ASSISTITI AGGIUNTIVI — gestione lead_assistiti
        // ═══════════════════════════════════════════════════════════════

        // Contesto corrente per il form assistiti
        let _currentAssistitiLeadId = null;

        function toggleLeadAssistitiForm() {
            const panel = document.getElementById('assistitoFormPanel');
            const title = document.getElementById('assistitoFormTitle');
            if (!panel) return;
            if (panel.classList.contains('hidden')) {
                // Reset per nuova aggiunta
                document.getElementById('assistitoEditId').value = '';
                document.getElementById('assNome').value = '';
                document.getElementById('assNazione').value = 'Italia';
                document.getElementById('assCognome').value = '';
                document.getElementById('assCF').value = '';
                document.getElementById('assDataNascita').value = '';
                document.getElementById('assLuogoNascita').value = '';
                document.getElementById('assIndirizzo').value = '';
                document.getElementById('assCap').value = '';
                document.getElementById('assCitta').value = '';
                document.getElementById('assProvincia').value = '';
                document.getElementById('assSpedizione').value = 'questo';
                document.getElementById('assIntestatario').value = 'assistito';
                document.getElementById('assNote').value = '';
                title.textContent = '➕ Nuovo Assistito';
                panel.classList.remove('hidden');
            } else {
                panel.classList.add('hidden');
            }
        }

        function cancelLeadAssistitoForm() {
            const panel = document.getElementById('assistitoFormPanel');
            if (panel) panel.classList.add('hidden');
        }

        function editLeadAssistitoForm(ass) {
            const panel = document.getElementById('assistitoFormPanel');
            const title = document.getElementById('assistitoFormTitle');
            if (!panel) return;
            document.getElementById('assistitoEditId').value = ass.id;
            document.getElementById('assNome').value = ass.nome || '';
            document.getElementById('assCognome').value = ass.cognome || '';
            document.getElementById('assCF').value = ass.codice_fiscale || '';
            document.getElementById('assDataNascita').value = ass.data_nascita || '';
            document.getElementById('assLuogoNascita').value = ass.luogo_nascita || '';
            document.getElementById('assIndirizzo').value = ass.indirizzo || '';
            document.getElementById('assCap').value = ass.cap || '';
            document.getElementById('assCitta').value = ass.citta || '';
                document.getElementById('assProvincia').value = ass.provincia || '';
            document.getElementById('assNazione').value    = ass.nazione    || 'Italia';
            document.getElementById('assSpedizione').value = ass.indirizzo_spedizione || 'questo';
            document.getElementById('assIntestatario').value = ass.intestatario_contratto || 'assistito';
            document.getElementById('assNote').value = ass.note || '';
            title.textContent = \`✏️ Modifica: \${ass.nome} \${ass.cognome}\`;
            panel.classList.remove('hidden');
            panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        async function saveLeadAssistito() {
            const leadId = _currentAssistitiLeadId;
            if (!leadId) return;
            const editId = document.getElementById('assistitoEditId').value;
            const nome    = document.getElementById('assNome').value.trim();
            const cognome = document.getElementById('assCognome').value.trim();
            if (!nome || !cognome) {
                showToast('❌ Nome e Cognome sono obbligatori', 'error');
                return;
            }
            const body = {
                nome, cognome,
                codice_fiscale:     document.getElementById('assCF').value.trim().toUpperCase() || null,
                data_nascita:       document.getElementById('assDataNascita').value || null,
                luogo_nascita:      document.getElementById('assLuogoNascita').value.trim() || null,
                indirizzo:          document.getElementById('assIndirizzo').value.trim() || null,
                cap:                document.getElementById('assCap').value.trim() || null,
                citta:              document.getElementById('assCitta').value.trim() || null,
                provincia:          document.getElementById('assProvincia').value.trim().toUpperCase() || null,
                nazione:            document.getElementById('assNazione').value.trim() || 'Italia',
                indirizzo_spedizione: document.getElementById('assSpedizione').value || 'questo',
                intestatario_contratto: document.getElementById('assIntestatario').value || 'assistito',
                note:               document.getElementById('assNote').value.trim() || null,
            };
            try {
                const isEdit = !!editId;
                const url    = isEdit
                    ? \`/api/leads/\${leadId}/assistiti/\${editId}\`
                    : \`/api/leads/\${leadId}/assistiti\`;
                const method = isEdit ? 'PATCH' : 'POST';
                const res  = await fetch(url, {
                    method, headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(body)
                });
                const data = await res.json();
                if (data.success) {
                    cancelLeadAssistitoForm();
                    loadLeadAssistiti(leadId);
                    showToast(isEdit ? '✅ Assistito aggiornato' : '✅ Assistito aggiunto', 'success');
                } else {
                    showToast('❌ Errore: ' + (data.error || 'Sconosciuto'), 'error');
                }
            } catch (e) {
                showToast('❌ Errore di rete: ' + e.message, 'error');
            }
        }

        async function deleteLeadAssistito(leadId, aid, nomeCompleto) {
            if (!confirm(\`Eliminare l'assistito "\${nomeCompleto}"? L'operazione non può essere annullata.\`)) return;
            try {
                const res  = await fetch(\`/api/leads/\${leadId}/assistiti/\${aid}\`, { method: 'DELETE' });
                const data = await res.json();
                if (data.success) {
                    loadLeadAssistiti(leadId);
                    showToast('✅ Assistito rimosso', 'success');
                } else {
                    showToast('❌ Errore: ' + (data.error || 'Sconosciuto'), 'error');
                }
            } catch (e) {
                showToast('❌ Errore di rete: ' + e.message, 'error');
            }
        }

        async function sendContractAssistito(leadId, aid, nomeCompleto) {
            if (!confirm(\`Inviare contratto per "\${nomeCompleto}"? Il contratto verrà generato e inviato via email.\`)) return;
            const btn = document.getElementById(\`btnContrattoAss-\${aid}\`);
            if (btn) { btn.disabled = true; btn.textContent = '⏳ Invio...'; }
            try {
                const res  = await fetch(\`/api/leads/\${leadId}/assistiti/\${aid}/send-contract\`, {
                    method: 'POST', headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({})
                });
                const data = await res.json();
                if (data.success) {
                    showToast(\`✅ Contratto inviato per \${nomeCompleto} (\${data.emailsSent || 0} email)\`, 'success');
                } else {
                    showToast('❌ Errore contratto: ' + (data.error || 'Sconosciuto'), 'error');
                }
            } catch (e) {
                showToast('❌ Errore di rete: ' + e.message, 'error');
            } finally {
                if (btn) { btn.disabled = false; btn.textContent = '📄 Contratto'; }
            }
        }

        async function sendConfigurazioneAssistito(leadId, aid, nomeCompleto) {
            if (!confirm(\`Inviare il form di configurazione per "\${nomeCompleto}"?\nIl link sarà inviato via email al richiedente/lead.\`)) return;
            const btn = document.getElementById(\`btnConfigAss-\${aid}\`);
            if (btn) { btn.disabled = true; btn.textContent = '⏳ Invio...'; }
            try {
                const res  = await fetch(\`/api/leads/\${leadId}/assistiti/\${aid}/send-configuration\`, {
                    method: 'POST', headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({})
                });
                const data = await res.json();
                if (data.success) {
                    showToast(\`✅ Form configurazione inviato per \${nomeCompleto}\`, 'success');
                } else {
                    showToast('❌ Errore: ' + (data.error || 'Sconosciuto'), 'error');
                }
            } catch (e) {
                showToast('❌ Errore di rete: ' + e.message, 'error');
            } finally {
                if (btn) { btn.disabled = false; btn.textContent = '⚙️ Config'; }
            }
        }

        async function generaDdtAssistito(leadId, aid, nomeCompleto) {
            if (!confirm(\`Generare DDT per "\${nomeCompleto}"?\`)) return;
            const btn = document.getElementById(\`btnDdtAss-\${aid}\`);
            if (btn) { btn.disabled = true; btn.textContent = '⏳ Genera...'; }
            try {
                const res  = await fetch(\`/api/leads/\${leadId}/assistiti/\${aid}/genera-ddt\`, {
                    method: 'POST', headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({})
                });
                const data = await res.json();
                if (data.success) {
                    showToast(\`✅ DDT generato per \${nomeCompleto}\`, 'success');
                    if (data.ddtId) showToast(\`📦 DDT ID: \${data.ddtId}\`, 'info');
                } else {
                    showToast('❌ Errore DDT: ' + (data.error || 'Sconosciuto'), 'error');
                }
            } catch (e) {
                showToast('❌ Errore di rete: ' + e.message, 'error');
            } finally {
                if (btn) { btn.disabled = false; btn.textContent = '📦 DDT'; }
            }
        }

        async function loadLeadAssistiti(leadId) {
            _currentAssistitiLeadId = leadId;
            const container = document.getElementById('leadAssistitiList');
            if (!container) return;
            try {
                const res  = await fetch(\`/api/leads/\${leadId}/assistiti\`);
                const data = await res.json();
                if (!data.success) {
                    container.innerHTML = '<p class="text-red-400 text-xs text-center py-2">Errore caricamento assistiti</p>';
                    return;
                }
                const list = data.assistiti || [];
                if (list.length === 0) {
                    container.innerHTML = '<p class="text-gray-400 text-xs text-center py-3 italic">Nessun assistito aggiuntivo — usa il pulsante ➕ per aggiungerne uno.</p>';
                    return;
                }
                // Salva la mappa id→oggetto per la funzione di modifica
                window._leadAssistitiMap = {};
                list.forEach(a => { window._leadAssistitiMap[a.id] = a; });

                container.innerHTML = list.map(ass => {
                    const sped = ass.indirizzo_spedizione === 'richiedente'
                        ? '<span class="text-orange-600 font-medium">→ Richiedente</span>'
                        : '<span class="text-gray-500">→ Indirizzo proprio</span>';
                    const intestBadge = (ass.intestatario_contratto || 'assistito') === 'richiedente'
                        ? '<span class="text-orange-600 font-medium">Richiedente/Lead</span>'
                        : '<span class="text-indigo-600 font-medium">Questo assistito</span>';
                    const indirizzoStr = [ass.indirizzo, ass.cap, ass.citta, ass.provincia ? \`(\${ass.provincia})\` : '']
                        .filter(Boolean).join(' ') || '<em class="text-gray-400">indirizzo non inserito</em>';
                    const cfStr = ass.codice_fiscale
                        ? \`<span class="font-mono text-gray-600">\${ass.codice_fiscale}</span>\`
                        : '';
                    const nomeEsc = (ass.nome + ' ' + ass.cognome).replace(/'/g, "\\'");
                    return \`
                    <div class="border border-indigo-200 bg-indigo-50 rounded-lg p-3 flex flex-col gap-1">
                        <div class="flex items-start justify-between gap-2">
                            <div class="flex-1 min-w-0">
                                <p class="font-semibold text-gray-900 text-sm">👤 \${ass.nome} \${ass.cognome}\${cfStr ? ' — ' + cfStr : ''}</p>
                                <p class="text-xs text-gray-600 mt-0.5">\${indirizzoStr}</p>
                                \${ass.note ? '<p class="text-xs text-gray-500 mt-0.5 italic">📝 ' + ass.note + '</p>' : ''}
                                <p class="text-xs mt-1">📦 Spedizione: \${sped} &nbsp;|&nbsp; 📄 Contratto: \${intestBadge}</p>
                            </div>
                            <div class="flex flex-col gap-1 flex-shrink-0">
                                <button id="btnContrattoAss-\${ass.id}"
                                    onclick="sendContractAssistito('\${leadId}',\${ass.id},'\${nomeEsc}')"
                                    class="px-2 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 transition whitespace-nowrap">📄 Contratto</button>
                                <button id="btnConfigAss-\${ass.id}"
                                    onclick="sendConfigurazioneAssistito('\${leadId}',\${ass.id},'\${nomeEsc}')"
                                    class="px-2 py-1 bg-indigo-600 text-white text-xs rounded hover:bg-indigo-700 transition whitespace-nowrap">⚙️ Config</button>
                                <button id="btnDdtAss-\${ass.id}"
                                    onclick="generaDdtAssistito('\${leadId}',\${ass.id},'\${nomeEsc}')"
                                    class="px-2 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700 transition whitespace-nowrap">📦 DDT</button>
                                <button
                                    onclick="editLeadAssistitoForm(window._leadAssistitiMap[\${ass.id}])"
                                    class="px-2 py-1 bg-yellow-500 text-white text-xs rounded hover:bg-yellow-600 transition whitespace-nowrap">✏️ Modifica</button>
                                <button
                                    onclick="deleteLeadAssistito('\${leadId}',\${ass.id},'\${nomeEsc}')"
                                    class="px-2 py-1 bg-red-500 text-white text-xs rounded hover:bg-red-600 transition whitespace-nowrap">🗑️ Elimina</button>
                            </div>
                        </div>
                    </div>\`;
                }).join('');
            } catch (e) {
                container.innerHTML = '<p class="text-red-400 text-xs text-center py-2">Errore di rete</p>';
            }
        }

        // ═══════════════════════════════════════════════════════════════

        async function loadInteractions(leadId) {
            try {
                const response = await fetch(\`/api/leads/\${leadId}/interactions\`);
                const data = await response.json();
                
                const container = document.getElementById('interactionsList');
                
                if (!data.success || data.interactions.length === 0) {
                    container.innerHTML = '<p class="text-gray-500 text-sm text-center py-4">Nessuna interazione registrata</p>';
                    return;
                }
                
                // Ordina per data decrescente (più recenti prima)
                const interactions = data.interactions.sort((a, b) => 
                    new Date(b.data).getTime() - new Date(a.data).getTime()
                );
                
                container.innerHTML = interactions.map(int => {
                    const date = new Date(int.data).toLocaleString('it-IT');
                    const tipoIcon = {
                        'telefono': 'fa-phone',
                        'email': 'fa-envelope',
                        'whatsapp': 'fa-whatsapp',
                        'sms': 'fa-sms',
                        'meeting': 'fa-handshake',
                        'videocall': 'fa-video',
                        'nota': 'fa-sticky-note',
                        'follow-up': 'fa-clock'
                    }[int.tipo] || 'fa-comment';
                    
                    const tipoColor = {
                        'telefono': 'bg-blue-100 text-blue-700',
                        'email': 'bg-green-100 text-green-700',
                        'whatsapp': 'bg-green-100 text-green-700',
                        'sms': 'bg-purple-100 text-purple-700',
                        'meeting': 'bg-yellow-100 text-yellow-700',
                        'videocall': 'bg-indigo-100 text-indigo-700',
                        'nota': 'bg-gray-100 text-gray-700',
                        'follow-up': 'bg-orange-100 text-orange-700'
                    }[int.tipo] || 'bg-gray-100 text-gray-700';
                    
                    return \`
                        <div class="border-l-4 border-blue-500 bg-gray-50 p-3 rounded-r mb-3">
                            <div class="flex items-start justify-between mb-2">
                                <div class="flex items-center space-x-2">
                                    <span class="px-2 py-1 \${tipoColor} text-xs rounded font-medium">
                                        <i class="fas \${tipoIcon} mr-1"></i>\${int.tipo}
                                    </span>
                                    <span class="text-xs text-gray-500">\${date}</span>
                                </div>
                                <span class="text-xs font-medium text-gray-600">\${int.operatore || 'N/A'}</span>
                            </div>
                            <p class="text-sm text-gray-700 mb-1"><strong>Nota:</strong> \${int.nota || '-'}</p>
                            \${int.azione ? '<p class="text-sm text-gray-700"><strong>Azione:</strong> ' + int.azione + '</p>' : ''}
                        </div>
                    \`;
                }).join('');
            } catch (error) {
                console.error('Errore caricamento interazioni:', error);
                document.getElementById('interactionsList').innerHTML = 
                    '<p class="text-red-500 text-sm text-center py-4">Errore caricamento interazioni</p>';
            }
        }
        
        async function addInteraction() {
            const leadId = document.getElementById('viewLeadId').textContent;
            const tipo = document.getElementById('interactionTipo').value;
            const nota = document.getElementById('interactionNota').value.trim();
            const azione = document.getElementById('interactionAzione').value.trim();
            const operatore = document.getElementById('interactionOperatore').value;
            
            if (!nota) {
                alert('⚠️ Inserisci una nota per questa interazione');
                return;
            }
            
            try {
                const response = await fetch(\`/api/leads/\${leadId}/interactions\`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ tipo, nota, azione, operatore })
                });
                
                const data = await response.json();
                
                if (data.success) {
                    // Reset form
                    document.getElementById('interactionNota').value = '';
                    document.getElementById('interactionAzione').value = '';
                    
                    // Ricarica interazioni
                    await loadInteractions(leadId);
                    
                    alert('✅ Interazione aggiunta con successo');
                } else {
                    alert('❌ Errore: ' + (data.error || 'Impossibile aggiungere interazione'));
                }
            } catch (error) {
                console.error('Errore aggiunta interazione:', error);
                alert('❌ Errore di rete');
            }
        }
        
        function editLead(leadId) {
            const lead = allLeads.find(l => l.id === leadId);
            if (!lead) {
                alert('❌ Lead non trovato');
                return;
            }
            
            // Usa lo stesso modal del nuovo lead, ma con dati pre-compilati
            // Imposta flag edit mode
            window.editingLeadId = leadId;
            
            // Pre-compila TUTTI i campi
            document.getElementById('newNome').value = lead.nomeRichiedente || '';
            document.getElementById('newCognome').value = lead.cognomeRichiedente || '';
            document.getElementById('newEmail').value = lead.email || lead.email || '';
            document.getElementById('newTelefono').value = lead.telefono || lead.telefono || '';
            document.getElementById('newIndirizzoIntestatario').value = lead.indirizzoIntestatario || '';
            document.getElementById('newCapIntestatario').value       = lead.capIntestatario       || '';
            document.getElementById('newCittaIntestatario').value     = lead.cittaIntestatario     || '';
            document.getElementById('newProvinciaIntestatario').value = lead.provinciaIntestatario || '';
            document.getElementById('newNazioneIntestatario').value   = lead.nazione_intestatario  || 'Italia';
            document.getElementById('newCFRichiedente').value         = (lead.cfIntestatario || lead.codiceFiscaleIntestatario || '').toUpperCase();
            
            document.getElementById('newNomeAssistito').value = lead.nomeAssistito || '';
            document.getElementById('newCognomeAssistito').value = lead.cognomeAssistito || '';
            document.getElementById('newLuogoNascita').value = lead.luogoNascitaAssistito || '';
            document.getElementById('newDataNascita').value = lead.dataNascitaAssistito || '';
            document.getElementById('newIndirizzoAssistito').value = lead.indirizzoAssistito || '';
            document.getElementById('newCapAssistito').value = lead.capAssistito || '';
            document.getElementById('newCittaAssistito').value = lead.cittaAssistito || '';
            document.getElementById('newProvinciaAssistito').value = lead.provinciaAssistito || '';
            document.getElementById('newCodiceFiscale').value = lead.cfAssistito || lead.cfAssistito || '';
            document.getElementById('newCondizioniSalute').value = lead.condizioniSalute || '';
            
            // Indirizzo spedizione personalizzato
            document.getElementById('newSpedNome').value      = lead.sped_nome      || '';
            document.getElementById('newSpedIndirizzo').value = lead.sped_indirizzo || '';
            document.getElementById('newSpedCap').value       = lead.sped_cap       || '';
            document.getElementById('newSpedCitta').value     = lead.sped_citta     || '';
            document.getElementById('newSpedProvincia').value = lead.sped_provincia || '';
            document.getElementById('newSpedNazione').value   = lead.sped_nazione   || 'Italia';
            document.getElementById('newNazioneAssistito').value = lead.nazione_assistito || 'Italia';

            // Intestatario contratto
            const intestatario = lead.intestatarioContratto || 'richiedente';
            if (intestatario === 'richiedente') {
                document.getElementById('newIntestatarioRichiedente').checked = true;
            } else {
                document.getElementById('newIntestatarioAssistito').checked = true;
            }
            
            document.getElementById('newServizio').value = lead.servizio || 'eCura PRO';
            updatePrices(); // Aggiorna prezzi in base al servizio
            document.getElementById('newPiano').value = lead.piano || 'BASE';
            document.getElementById('newCanale').value = encodeCanaleSelection(lead);
            
            document.getElementById('newVuoleBrochure').checked = (lead.vuoleBrochure === 'Si');
            document.getElementById('newVuoleContratto').checked = (lead.vuoleContratto === 'Si');
            document.getElementById('newVuoleManuale').checked = (lead.vuoleManuale === 'Si');
            
            document.getElementById('newConsensoPrivacy').checked = (lead.gdprConsent === 1);
            document.getElementById('newConsensoMarketing').checked = (lead.consensoMarketing === 'Si');
            document.getElementById('newConsensoTerze').checked = (lead.consensoTerze === 'Si');
            
            document.getElementById('newNote').value = lead.note || '';
            
            // Cambia titolo e sottotitolo modal per edit mode
            const modalTitle = document.querySelector('#newLeadModal h2');
            const modalSubtitle = document.querySelector('#newLeadModal .text-blue-100');
            const submitButton = document.getElementById('submitLeadButton');
            
            if (modalTitle) {
                modalTitle.textContent = '✏️ Modifica Lead';
            }
            if (modalSubtitle) {
                modalSubtitle.textContent = 'Modifica i dati del lead esistente';
            }
            if (submitButton) {
                submitButton.innerHTML = '💾 Aggiorna Lead';
            }
            
            // Rimuovi required dai campi in edit mode (puoi modificare solo alcuni campi)
            document.querySelectorAll('#newLeadForm [required]').forEach(field => {
                field.removeAttribute('required');
            });
            
            // Mostra sezione interazioni e carica lo storico
            const interactionsSection = document.getElementById('editInteractionsSection');
            if (interactionsSection) {
                interactionsSection.classList.remove('hidden');
                loadEditInteractions(leadId);
            }
            
            openModal('newLeadModal');
        }
        
        async function loadEditInteractions(leadId) {
            try {
                const response = await fetch(\`/api/leads/\${leadId}/interactions\`);
                const data = await response.json();
                
                const container = document.getElementById('editInteractionsList');
                
                if (!data.success || data.interactions.length === 0) {
                    container.innerHTML = '<p class="text-gray-500 text-xs text-center py-4">Nessuna interazione registrata</p>';
                    return;
                }
                
                // Ordina per data decrescente (più recenti prima)
                const interactions = data.interactions.sort((a, b) => 
                    new Date(b.data).getTime() - new Date(a.data).getTime()
                );
                
                container.innerHTML = interactions.map(int => {
                    const date = new Date(int.data).toLocaleString('it-IT', { dateStyle: 'short', timeStyle: 'short' });
                    const tipoIcon = {
                        'telefono': 'fa-phone',
                        'email': 'fa-envelope',
                        'whatsapp': 'fa-whatsapp',
                        'sms': 'fa-sms',
                        'meeting': 'fa-handshake',
                        'videocall': 'fa-video',
                        'nota': 'fa-sticky-note',
                        'follow-up': 'fa-clock'
                    }[int.tipo] || 'fa-comment';
                    
                    const tipoColor = {
                        'telefono': 'bg-blue-100 text-blue-700',
                        'email': 'bg-green-100 text-green-700',
                        'whatsapp': 'bg-green-100 text-green-700',
                        'sms': 'bg-purple-100 text-purple-700',
                        'meeting': 'bg-yellow-100 text-yellow-700',
                        'videocall': 'bg-indigo-100 text-indigo-700',
                        'nota': 'bg-gray-100 text-gray-700',
                        'follow-up': 'bg-orange-100 text-orange-700'
                    }[int.tipo] || 'bg-gray-100 text-gray-700';
                    
                    return \`
                        <div class="border-l-4 border-blue-500 bg-white p-2 rounded-r mb-2 text-xs">
                            <div class="flex items-start justify-between mb-1">
                                <div class="flex items-center space-x-2">
                                    <span class="px-2 py-0.5 \${tipoColor} text-xs rounded font-medium">
                                        <i class="fas \${tipoIcon} mr-1"></i>\${int.tipo}
                                    </span>
                                    <span class="text-xs text-gray-500">\${date}</span>
                                </div>
                                <span class="text-xs font-medium text-gray-600">\${int.operatore || 'N/A'}</span>
                            </div>
                            <p class="text-xs text-gray-700 mb-1"><strong>Nota:</strong> \${int.nota || '-'}</p>
                            \${int.azione ? '<p class="text-xs text-gray-700"><strong>Azione:</strong> ' + int.azione + '</p>' : ''}
                        </div>
                    \`;
                }).join('');
            } catch (error) {
                console.error('Errore caricamento interazioni:', error);
                document.getElementById('editInteractionsList').innerHTML = 
                    '<p class="text-red-500 text-xs text-center py-4">Errore caricamento</p>';
            }
        }
        
        async function addEditInteraction() {
            const leadId = window.editingLeadId;
            if (!leadId) {
                alert('❌ Lead ID non trovato');
                return;
            }
            
            const tipo = document.getElementById('editInteractionTipo').value;
            const nota = document.getElementById('editInteractionNota').value.trim();
            const azione = document.getElementById('editInteractionAzione').value.trim();
            const operatore = document.getElementById('editInteractionOperatore').value;
            
            if (!nota) {
                alert('⚠️ Inserisci una nota per questa interazione');
                return;
            }
            
            try {
                const response = await fetch(\`/api/leads/\${leadId}/interactions\`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ tipo, nota, azione, operatore })
                });
                
                const data = await response.json();
                
                if (data.success) {
                    // Reset form
                    document.getElementById('editInteractionNota').value = '';
                    document.getElementById('editInteractionAzione').value = '';
                    
                    // Ricarica interazioni
                    await loadEditInteractions(leadId);
                    
                    alert('✅ Interazione aggiunta con successo');
                } else {
                    alert('❌ Errore: ' + (data.error || 'Impossibile aggiungere interazione'));
                }
            } catch (error) {
                console.error('Errore aggiunta interazione:', error);
                alert('❌ Errore di rete');
            }
        }
        
        // saveEditLead() rimossa - ora usa saveNewLead() con modalità edit
        
        async function deleteLead(leadId) {
            if (!confirm("⚠️ Sei sicuro di voler eliminare questo lead?\\n\\nQuesta operazione è irreversibile.")) {
                return;
            }
            
            try {
                const response = await fetch(\`/api/leads/\${leadId}\`, {
                    method: 'DELETE'
                });
                
                const result = await response.json();
                
                if (result.success) {
                    alert('✅ Lead eliminato con successo!');
                    loadLeadsData();
                } else {
                    alert('❌ Errore: ' + result.error);
                }
            } catch (error) {
                alert('❌ Errore di comunicazione: ' + error.message);
            }
        }
        
        async function updateContactManager(leadId, cm) {
            try {
                const response = await fetch(\`/api/leads/\${leadId}/cm\`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ cm: cm || null })
                });
                
                const result = await response.json();
                
                if (result.success) {
                    // Aggiorna il valore in allLeads
                    const lead = allLeads.find(l => l.id === leadId);
                    if (lead) {
                        lead.cm = cm || null;
                    }
                    console.log(\`✅ Contact Manager aggiornato: \${leadId} → \${cm || 'nessuno'}\`);
                } else {
                    alert('❌ Errore aggiornamento CM: ' + result.error);
                    loadLeadsData(); // Ricarica per ripristinare il valore precedente
                }
            } catch (error) {
                console.error('❌ Errore aggiornamento CM:', error);
                alert('❌ Errore di comunicazione: ' + error.message);
                loadLeadsData(); // Ricarica per ripristinare il valore precedente
            }
        }

        async function updateTemperatura(leadId, temperatura) {
            try {
                const response = await fetch(\`/api/leads/\${leadId}/temperatura\`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                    body: JSON.stringify({ temperatura: temperatura || null })
                });
                if (!response.ok) {
                    console.error(\`❌ Errore HTTP \${response.status} aggiornamento temperatura: \${leadId}\`);
                    return; // NON ricaricare: evita il loop infinito
                }
                const result = await response.json();
                if (result.success) {
                    const lead = allLeads.find(l => l.id === leadId);
                    if (lead) lead.temperatura = temperatura || null;
                    console.log(\`✅ Temperatura aggiornata: \${leadId} → \${temperatura || '—'}\`);
                } else {
                    console.error('❌ Errore aggiornamento temperatura: ' + result.error);
                    // NON ricaricare: evita il loop infinito
                }
            } catch (error) {
                console.error('❌ Errore aggiornamento temperatura:', error);
                // NON ricaricare: evita il loop infinito
            }
        }

        // Calcola e salva la temperatura automatica in base allo stato del lead
        async function calcTemperaturaAuto(leadId, stato) {
            const statoLower = (stato || '').toLowerCase();
            let temp = null;
            if (['interessato','in_trattativa','contattato'].includes(statoLower)) {
                temp = 'caldo';
            } else if (['nuovo','da_ricontattare'].includes(statoLower)) {
                temp = 'tiepido';
            } else if (['non_risponde','non_interessato','numero_non_attivo','problemi_economici','inps'].includes(statoLower)) {
                temp = 'freddo';
            } else if (['perso','convertito','annullato'].includes(statoLower)) {
                // perso/convertito/annullato → nessuna temperatura (neutro)
                temp = null;
            } else {
                // stato sconosciuto o vuoto → nessuna temperatura
                temp = null;
            }
            // Aggiorna ottimisticamente allLeads prima della chiamata API
            // ⚠️ IMPORTANTE: questo evita che il re-render riattivi il loop
            // (la condizione !lead.temperatura al render non scatterà di nuovo)
            const lead = allLeads.find(l => l.id === leadId);
            if (lead) lead.temperatura = temp;
            await updateTemperatura(leadId, temp);
            // Aggiorna visivamente il select senza ricaricare tutta la tabella
            const selects = document.querySelectorAll('.temp-select[data-lead-id="' + leadId + '"]');
            selects.forEach(function(s) { s.value = temp || ''; });
        }

        async function updateLeadStatus(leadId, stato) {
            try {
                const response = await fetch(\`/api/leads/\${leadId}\`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ stato: stato || null })
                });
                
                const result = await response.json();
                
                if (result.success) {
                    // Aggiorna il valore in allLeads
                    const lead = allLeads.find(l => l.id === leadId);
                    if (lead) {
                        lead.stato = stato || null;
                    }
                    
                    // Aggiorna il colore dello sfondo del select
                    const select = document.getElementById(\`statusSelect-\${leadId}\`);
                    if (select) {
                        const colors = {
                            'nuovo': '#dbeafe',
                            'contattato': '#fef3c7',
                            'interessato': '#d1fae5',
                            'in_trattativa': '#e0e7ff',
                            'convertito': '#d1fae5',
                            'perso': '#fee2e2',
                            'non_interessato': '#f3f4f6',
                            'da_ricontattare': '#fef3c7'
                        };
                        select.style.background = colors[stato] || '#fff';
                    }
                    
                    console.log(\`✅ Stato aggiornato: \${leadId} → \${stato || 'nessuno'}\`);
                } else {
                    alert('❌ Errore aggiornamento stato: ' + result.error);
                    loadLeadsData();
                }
            } catch (error) {
                console.error('❌ Errore aggiornamento stato:', error);
                alert('❌ Errore di comunicazione: ' + error.message);
                loadLeadsData();
            }
        }
        
        function openInteractionsModal(leadId) {
            window.currentInteractionLeadId = leadId;
            const lead = allLeads.find(l => l.id === leadId);
            if (!lead) {
                alert('❌ Lead non trovato');
                return;
            }
            
            // Popola info lead nel modale
            document.getElementById('intModalLeadName').textContent = 
                (lead.nomeRichiedente || '') + ' ' + (lead.cognomeRichiedente || '').trim() || lead.email;
            document.getElementById('intModalLeadContact').textContent = 
                (lead.email || '') + ' • ' + (lead.telefono || '');
            document.getElementById('intModalLeadId').textContent = leadId;
            
            // Carica lo storico interazioni
            loadInteractionsModal(leadId);
            
            // Reset form nuova interazione
            document.getElementById('intModalTipo').value = 'telefono';
            document.getElementById('intModalOperatore').value = 'Stefania Rocca';
            document.getElementById('intModalNota').value = '';
            document.getElementById('intModalAzione').value = '';
            
            // Attach event listeners to modal buttons
            setTimeout(() => {
                const saveBtn = document.getElementById('saveInteractionBtn');
                const closeBtn = document.getElementById('closeInteractionsModalBtn');
                
                if (saveBtn) {
                    saveBtn.replaceWith(saveBtn.cloneNode(true)); // Remove old listeners
                    document.getElementById('saveInteractionBtn').addEventListener('click', addInteractionFromModal);
                }
                
                if (closeBtn) {
                    closeBtn.replaceWith(closeBtn.cloneNode(true)); // Remove old listeners
                    document.getElementById('closeInteractionsModalBtn').addEventListener('click', () => closeModal('interactionsModal'));
                }
            }, 0);
            
            // Apri il modale
            openModal('interactionsModal');
        }
        
        async function loadInteractionsModal(leadId) {
            try {
                const response = await fetch('/api/leads/' + leadId + '/interactions');
                const data = await response.json();
                
                const container = document.getElementById('intModalInteractionsList');
                
                if (!data.success || data.interactions.length === 0) {
                    container.innerHTML = '<p class="text-gray-500 text-xs text-center py-4">📭 Nessuna interazione registrata per questo lead</p>';
                    return;
                }
                
                // Ordina per data decrescente (più recenti prima)
                const interactions = data.interactions.sort((a, b) => 
                    new Date(b.data).getTime() - new Date(a.data).getTime()
                );
                
                container.innerHTML = interactions.map(int => {
                    const date = new Date(int.data).toLocaleString('it-IT', { 
                        dateStyle: 'short', 
                        timeStyle: 'short' 
                    });
                    const tipoIcon = {
                        'telefono': 'fa-phone',
                        'email': 'fa-envelope',
                        'whatsapp': 'fa-whatsapp',
                        'sms': 'fa-sms',
                        'meeting': 'fa-handshake',
                        'videocall': 'fa-video',
                        'nota': 'fa-sticky-note',
                        'follow-up': 'fa-clock'
                    }[int.tipo] || 'fa-comment';
                    
                    const tipoColor = {
                        'telefono': 'bg-blue-100 text-blue-700 border-blue-300',
                        'email': 'bg-green-100 text-green-700 border-green-300',
                        'whatsapp': 'bg-green-100 text-green-700 border-green-300',
                        'sms': 'bg-purple-100 text-purple-700 border-purple-300',
                        'meeting': 'bg-yellow-100 text-yellow-700 border-yellow-300',
                        'videocall': 'bg-indigo-100 text-indigo-700 border-indigo-300',
                        'nota': 'bg-gray-100 text-gray-700 border-gray-300',
                        'follow-up': 'bg-orange-100 text-orange-700 border-orange-300'
                    }[int.tipo] || 'bg-gray-100 text-gray-700 border-gray-300';
                    
                    let html = '<div class="mb-3 p-3 bg-white border-l-4 ' + tipoColor + ' rounded-lg shadow-sm">';
                    html += '<div class="flex justify-between items-start mb-2">';
                    html += '<span class="inline-flex items-center px-2 py-1 text-xs font-medium ' + tipoColor + ' rounded">';
                    html += '<i class="fas ' + tipoIcon + ' mr-1"></i> ' + int.tipo.toUpperCase();
                    html += '</span>';
                    html += '<span class="text-xs text-gray-500">' + date + '</span>';
                    html += '</div>';
                    html += '<p class="text-sm text-gray-800 mb-1"><strong>Nota:</strong> ' + (int.nota || '-') + '</p>';
                    if (int.azione) {
                        html += '<p class="text-sm text-blue-700"><strong>Azione:</strong> ' + int.azione + '</p>';
                    }
                    if (int.operatore) {
                        html += '<p class="text-xs text-gray-600 mt-2"><i class="fas fa-user-circle"></i> <strong>' + int.operatore + '</strong></p>';
                    }
                    html += '</div>';
                    return html;
                }).join('');
            } catch (error) {
                console.error('Errore caricamento interazioni:', error);
                document.getElementById('intModalInteractionsList').innerHTML = 
                    '<p class="text-red-500 text-xs text-center py-4">❌ Errore nel caricamento delle interazioni</p>';
            }
        }
        
        async function addInteractionFromModal() {
            const leadId = window.currentInteractionLeadId;
            if (!leadId) {
                alert('❌ Errore: ID lead non trovato');
                return;
            }
            
            const tipo = document.getElementById('intModalTipo').value;
            const operatore = document.getElementById('intModalOperatore').value;
            const nota = document.getElementById('intModalNota').value.trim();
            const azione = document.getElementById('intModalAzione').value.trim();
            
            if (!nota) {
                alert('⚠️ Inserisci una nota per questa interazione');
                return;
            }
            
            try {
                const response = await fetch('/api/leads/' + leadId + '/interactions', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        data: new Date().toISOString(),
                        tipo,
                        nota,
                        azione: azione || null,
                        operatore
                    })
                });
                
                const data = await response.json();
                
                if (data.success) {
                    alert('✅ Interazione salvata con successo!');
                    // Ricarica lo storico
                    loadInteractionsModal(leadId);
                    // Reset form
                    document.getElementById('intModalNota').value = '';
                    document.getElementById('intModalAzione').value = '';
                } else {
                    alert('❌ Errore: ' + (data.error || 'Errore sconosciuto'));
                }
            } catch (error) {
                console.error('Errore salvataggio interazione:', error);
                alert('❌ Errore di comunicazione: ' + error.message);
            }
        }
        
        function openModal(modalId) {
            document.getElementById(modalId).classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }
        
        function closeModal(modalId) {
            document.getElementById(modalId).classList.add('hidden');
            document.body.style.overflow = 'auto';
            
            // Reset edit mode quando si chiude il modal newLeadModal
            if (modalId === 'newLeadModal') {
                window.editingLeadId = null;
                const modalTitle = document.querySelector('#newLeadModal h2');
                const modalSubtitle = document.querySelector('#newLeadModal .text-blue-100');
                const submitButton = document.getElementById('submitLeadButton');
                
                if (modalTitle) {
                    modalTitle.textContent = '🆕 Richiedi il tuo servizio eCura';
                }
                if (modalSubtitle) {
                    modalSubtitle.textContent = 'Compila il form per ricevere brochure e contratto personalizzato';
                }
                if (submitButton) {
                    submitButton.innerHTML = '✉️ Invia Richiesta';
                }
                
                // Ripristina i required solo sui campi principali
                const requiredFields = ['newNome', 'newCognome', 'newEmail', 'newTelefono'];
                requiredFields.forEach(fieldId => {
                    const field = document.getElementById(fieldId);
                    if (field) field.setAttribute('required', 'required');
                });
            }
        }
        
        function openNewLeadModal() {
            // Reset edit mode
            window.editingLeadId = null;
            
            // Reset form
            document.getElementById('newLeadForm').reset();
            
            // Reset titolo, sottotitolo, pulsante e modalità
            document.getElementById('isEditMode').value = '';
            const modalTitle = document.querySelector('#newLeadModal h2');
            const modalSubtitle = document.querySelector('#newLeadModal .text-blue-100');
            const submitButton = document.getElementById('submitLeadButton');
            
            if (modalTitle) {
                modalTitle.textContent = '🆕 Richiedi il tuo servizio eCura';
            }
            if (modalSubtitle) {
                modalSubtitle.textContent = 'Compila il form per ricevere brochure e contratto personalizzato';
            }
            if (submitButton) {
                submitButton.innerHTML = '✉️ Invia Richiesta';
            }
            
            // Ripristina i required solo sui campi principali
            const requiredFields = ['newNome', 'newCognome', 'newEmail', 'newTelefono'];
            requiredFields.forEach(fieldId => {
                const field = document.getElementById(fieldId);
                if (field) field.setAttribute('required', 'required');
            });
            
            // Nascondi sezione interazioni (solo per Edit)
            const interactionsSection = document.getElementById('editInteractionsSection');
            if (interactionsSection) {
                interactionsSection.classList.add('hidden');
            }
            
            // ✅ FIX BUG 5: form.reset() azzera il select → ripristina il valore default
            // prima di chiamare updatePrices() altrimenti essa trova servizio="" e ritorna
            const newServizioEl = document.getElementById('newServizio');
            if (newServizioEl && !newServizioEl.value) {
                newServizioEl.value = 'eCura PRO';
            }
            
            openModal('newLeadModal');
            // Aggiorna prezzi iniziali (con servizio già impostato)
            updatePrices();
            
            // Aggiungi event listener per calcolo età automatico
            const dataNascitaInput = document.getElementById('newDataNascita');
            if (dataNascitaInput) {
                dataNascitaInput.addEventListener('blur', calculateAge);
                dataNascitaInput.addEventListener('change', calculateAge);
            }
        }
        
        function calculateAge() {
            const dataNascitaInput = document.getElementById('newDataNascita');
            const etaDisplay = document.getElementById('etaCalcolata');
            
            if (!dataNascitaInput || !dataNascitaInput.value) {
                if (etaDisplay) etaDisplay.textContent = '';
                return;
            }
            
            // Parse data in formato DD/MM/YYYY
            const dataNascitaValue = dataNascitaInput.value.trim();
            const parts = dataNascitaValue.split('/');
            
            if (parts.length !== 3) {
                if (etaDisplay) etaDisplay.textContent = 'Formato non valido (usa DD/MM/YYYY)';
                return;
            }
            
            const day = parseInt(parts[0], 10);
            const month = parseInt(parts[1], 10) - 1; // I mesi in JS partono da 0
            const year = parseInt(parts[2], 10);
            
            if (isNaN(day) || isNaN(month) || isNaN(year)) {
                if (etaDisplay) etaDisplay.textContent = 'Data non valida';
                return;
            }
            
            const dataNascita = new Date(year, month, day);
            const oggi = new Date();
            
            let eta = oggi.getFullYear() - dataNascita.getFullYear();
            const meseOggi = oggi.getMonth();
            const giornoOggi = oggi.getDate();
            
            // Aggiusta età se il compleanno non è ancora passato quest'anno
            if (meseOggi < dataNascita.getMonth() || 
                (meseOggi === dataNascita.getMonth() && giornoOggi < dataNascita.getDate())) {
                eta--;
            }
            
            if (eta < 0 || eta > 120) {
                if (etaDisplay) etaDisplay.textContent = 'Et\u00E0 non valida';
                return;
            }
            
            if (etaDisplay) {
                etaDisplay.textContent = 'Et\u00E0: ' + eta + ' anni';
                etaDisplay.className = 'text-sm font-semibold text-green-600 mt-1';
            }
        }
        
        function updatePrices() {
            const servizio = document.getElementById('newServizio').value;
            const pianoSelect = document.getElementById('newPiano');
            const priceNote = document.getElementById('priceNote');
            
            // ✅ FIX CRITICO: Salva il valore selezionato PRIMA di ricostruire innerHTML
            // Senza questo salvataggio, quando l'utente sceglie AVANZATO e updatePrices()
            // ricostruisce le <option>, il browser torna alla prima option (BASE), 
            // impedendo di cambiare il piano tramite CRUD.
            const pianoCorrente = pianoSelect.value;
            
            // Prezzi per servizio (primo anno / rinnovo) - AGGIORNATI da ecura.it
            const prices = {
                'eCura FAMILY': {
                    BASE: { primo: 390, rinnovo: 200 },
                    AVANZATO: { primo: 690, rinnovo: 500 }
                },
                'eCura PRO': {
                    BASE: { primo: 480, rinnovo: 240 },
                    AVANZATO: { primo: 840, rinnovo: 600 }
                },
                'eCura PREMIUM': {
                    BASE: { primo: 590, rinnovo: 300 },
                    AVANZATO: { primo: 990, rinnovo: 750 }
                }
            };
            
            if (!servizio || !prices[servizio]) {
                pianoSelect.innerHTML = '<option value="">Seleziona prima un servizio</option>';
                priceNote.textContent = 'Seleziona un servizio per vedere i prezzi';
                return;
            }
            
            const servicePrices = prices[servizio];
            const dispositivo = servizio.includes('PREMIUM') ? 'SiDLY Vital Care' : 'SiDLY Care PRO';
            
            pianoSelect.innerHTML = \`
                <option value="BASE">Piano BASE - €\${servicePrices.BASE.primo}/anno (rinnovo €\${servicePrices.BASE.rinnovo}/anno)</option>
                <option value="AVANZATO">Piano AVANZATO - €\${servicePrices.AVANZATO.primo}/anno (rinnovo €\${servicePrices.AVANZATO.rinnovo}/anno)</option>
            \`;
            
            // ✅ FIX CRITICO: Ripristina il valore selezionato dall'utente dopo la ricostruzione HTML
            // Questo permette di cambiare BASE→AVANZATO (e viceversa) tramite CRUD penna
            if (pianoCorrente && (pianoCorrente === 'BASE' || pianoCorrente === 'AVANZATO')) {
                pianoSelect.value = pianoCorrente;
            }
            
            priceNote.textContent = \`I prezzi mostrati sono per il servizio \${servizio}. Include dispositivo \${dispositivo}.\`;
        }
        
        // Decodifica il value strutturato del select newCanale ("fonte|canale_acquisizione|dettaglio_fonte")
        // in 3 campi separati pronti per il DB.
        // Esempi:
        //   "ecura|META|FORM"          → fonte='Form eCura', canale_acquisizione='META',    dettaglio_fonte='FORM'
        //   "ecura|GOOGLE|ecura_landing"→ fonte='Form eCura', canale_acquisizione='GOOGLE',  dettaglio_fonte='ecura_landing'
        //   "Privati IRBEMA||"         → fonte='Privati IRBEMA', canale_acquisizione=null,   dettaglio_fonte=null
        function decodeCanaleSelection(val) {
            if (!val) return { fonte: '', canale_acquisizione: null, dettaglio_fonte: null };
            const parts = val.split('|');
            const rawFonte   = parts[0] || '';
            const rawCanale  = parts[1] || '';
            const rawDett    = parts[2] || '';
            const fonte = rawFonte === 'ecura' ? 'Form eCura' : rawFonte;
            const canale_acquisizione = rawCanale || null;
            const dettaglio_fonte = rawDett || null;
            return { fonte, canale_acquisizione, dettaglio_fonte };
        }

        // Dato un lead DB, restituisce il value del select newCanale corrispondente.
        // Usato da openEditLead() per ripopolare il select.
        function encodeCanaleSelection(lead) {
            const fonte   = (lead.fonte || '').trim();
            const canale  = (lead.canale_acquisizione || '').trim().toUpperCase();
            const dett    = (lead.dettaglio_fonte || '').trim();

            // Lead eCura (form o landing)
            if (fonte === 'Form eCura' || fonte.startsWith('Form eCura_')) {
                const c = canale || 'GOOGLE';
                const d = dett === 'ecura_landing' ? 'ecura_landing' : 'FORM';
                return \`ecura|\${c}|\${d}\`;
            }
            // Tutte le altre fonti: usa la fonte raw come prima parte
            return \`\${fonte}||\`;
        }

        async function saveNewLead() {
            const isEditMode = !!window.editingLeadId;
            const leadId = window.editingLeadId;
            
            const formData = {
                // Dati richiedente
                nomeRichiedente: document.getElementById('newNome').value,
                cognomeRichiedente: document.getElementById('newCognome').value,
                email: document.getElementById('newEmail').value,
                telefono: document.getElementById('newTelefono').value,
                cfIntestatario:        document.getElementById('newCFRichiedente')?.value?.trim()?.toUpperCase() || '',
                indirizzoIntestatario: document.getElementById('newIndirizzoIntestatario')?.value?.trim() || '',
                capIntestatario:       document.getElementById('newCapIntestatario')?.value?.trim()       || '',
                cittaIntestatario:     document.getElementById('newCittaIntestatario')?.value?.trim()     || '',
                provinciaIntestatario: document.getElementById('newProvinciaIntestatario')?.value?.trim()?.toUpperCase() || '',
                nazione_intestatario:  document.getElementById('newNazioneIntestatario')?.value?.trim()  || 'Italia',
                
                // Dati assistito
                nomeAssistito: document.getElementById('newNomeAssistito').value,
                cognomeAssistito: document.getElementById('newCognomeAssistito').value,
                luogoNascitaAssistito: document.getElementById('newLuogoNascita').value,
                dataNascitaAssistito: document.getElementById('newDataNascita').value,
                indirizzoAssistito: document.getElementById('newIndirizzoAssistito').value,
                capAssistito: document.getElementById('newCapAssistito').value,
                cittaAssistito: document.getElementById('newCittaAssistito').value,
                provinciaAssistito: document.getElementById('newProvinciaAssistito').value.toUpperCase(),
                cfAssistito: document.getElementById('newCodiceFiscale').value.toUpperCase(),
                
                // Indirizzo di spedizione personalizzato (sped_*)
                sped_nome:      document.getElementById('newSpedNome')?.value?.trim()       || '',
                sped_indirizzo: document.getElementById('newSpedIndirizzo')?.value?.trim()  || '',
                sped_cap:       document.getElementById('newSpedCap')?.value?.trim()        || '',
                sped_citta:     document.getElementById('newSpedCitta')?.value?.trim()      || '',
                sped_provincia: document.getElementById('newSpedProvincia')?.value?.trim()?.toUpperCase() || '',
                sped_nazione:   document.getElementById('newSpedNazione')?.value?.trim()    || 'Italia',
                nazione_assistito: document.getElementById('newNazioneAssistito')?.value?.trim() || 'Italia',

                // Intestatario contratto
                intestatarioContratto: document.querySelector('input[name="intestatario"]:checked').value,
                
                // Condizioni di salute
                condizioniSalute: document.getElementById('newCondizioniSalute').value,
                
                // Servizio e Piano + Prezzo calcolato
                servizio: document.getElementById('newServizio').value,
                piano: document.getElementById('newPiano').value,
                // Decodifica il select strutturato in 3 campi DB separati
                ...decodeCanaleSelection(document.getElementById('newCanale').value),
                prezzo_anno: (function() {
                    // Legge il prezzo direttamente dalla tabella prezzi (stessa usata in updatePrices)
                    const srv = document.getElementById('newServizio').value;
                    const pln = document.getElementById('newPiano').value;
                    const prices = {
                        'eCura FAMILY':  { BASE: 390,  AVANZATO: 690  },
                        'eCura PRO':     { BASE: 480,  AVANZATO: 840  },
                        'eCura PREMIUM': { BASE: 590,  AVANZATO: 990  }
                    };
                    return (prices[srv] && prices[srv][pln]) ? prices[srv][pln] : 0;
                })(),
                prezzo_rinnovo: (function() {
                    const srv = document.getElementById('newServizio').value;
                    const pln = document.getElementById('newPiano').value;
                    const rinnovi = {
                        'eCura FAMILY':  { BASE: 200,  AVANZATO: 500  },
                        'eCura PRO':     { BASE: 240,  AVANZATO: 600  },
                        'eCura PREMIUM': { BASE: 300,  AVANZATO: 750  }
                    };
                    return (rinnovi[srv] && rinnovi[srv][pln]) ? rinnovi[srv][pln] : 0;
                })(),
                
                // Preferenze
                vuoleBrochure: document.getElementById('newVuoleBrochure').checked ? 'Si' : 'No',
                vuoleContratto: document.getElementById('newVuoleContratto').checked ? 'Si' : 'No',
                vuoleManuale: document.getElementById('newVuoleManuale').checked ? 'Si' : 'No',
                
                // Consensi
                gdprConsent: document.getElementById('newConsensoPrivacy').checked,
                consensoMarketing: document.getElementById('newConsensoMarketing').checked ? 'Si' : 'No',
                consensoTerze: document.getElementById('newConsensoTerze').checked ? 'Si' : 'No',
                
                // Note
                note: document.getElementById('newNote').value
            };
            
            // Validation campi obbligatori SOLO in modalità nuovo lead
            if (!isEditMode) {
                if (!formData.nomeRichiedente || !formData.cognomeRichiedente || !formData.email || !formData.telefono) {
                    alert("⚠️ Compila tutti i campi obbligatori contrassegnati con * (Nome, Cognome, Email, Telefono)");
                    return;
                }
                
                // ✅ RIMOSSO: I campi assistito NON sono obbligatori
                // Il lead può essere creato senza dati assistito (verranno richiesti dopo via email)
                
                if (!formData.gdprConsent) {
                    alert("⚠️ Il consenso Privacy è obbligatorio");
                    return;
                }
            }
            // In modalità edit: nessuna validazione, puoi modificare quello che vuoi
            
            console.log(isEditMode ? '📝 Aggiornamento lead:' : '📤 Invio dati lead:', formData);
            
            try {
                const url = isEditMode ? '/api/leads/' + leadId : '/api/leads';
                const method = isEditMode ? 'PUT' : 'POST';
                
                console.log('[REQUEST] ' + method + ' ' + url);
                console.log('[PAYLOAD]', JSON.stringify(formData, null, 2));
                
                const response = await fetch(url, {
                    method: method,
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });
                
                console.log('[RESPONSE] Status: ' + response.status + ' ' + response.statusText);
                
                if (!response.ok) {
                    const errorText = await response.text();
                    console.error('[ERROR] Response:', errorText);
                    throw new Error('HTTP ' + response.status + ': ' + errorText.substring(0, 200));
                }
                
                const result = await response.json();
                console.log('[RESULT]', result);
                
                if (result.success) {
                    let message = isEditMode 
                        ? "✅ Lead aggiornato con successo!" 
                        : "✅ Lead creato con successo!\\n\\nID: " + (result.id || result.leadId);
                    
                    // Mostra email inviate solo per nuovo lead
                    if (!isEditMode && result.emails) {
                        message += "\\n\\n📧 Email inviate:";
                        if (result.emails.notifica && result.emails.notifica.sent) message += "\\n  ✓ Notifica nuovo lead";
                        if (result.emails.brochure && result.emails.brochure.sent) message += "\\n  ✓ Brochure al cliente";
                        if (result.emails.contratto && result.emails.contratto.sent) message += "\\n  ✓ Contratto al cliente";
                    }
                    
                    alert(message);
                    closeModal('newLeadModal');
                    document.getElementById('newLeadForm').reset();
                    
                    // Reset edit mode
                    window.editingLeadId = null;
                    const modalTitle = document.querySelector('#newLeadModal h2');
                    if (modalTitle) {
                        modalTitle.textContent = 'Richiedi il tuo servizio eCura';
                    }
                    
                    // Ricarica la pagina per aggiornare i dati
                    window.location.reload();
                } else {
                    alert("❌ Errore: " + (result.error || "Errore sconosciuto"));
                }
            } catch (error) {
                console.error(isEditMode ? "❌ Errore aggiornamento lead:" : "❌ Errore creazione lead:", error);
                alert("❌ Errore di comunicazione: " + error.message);
            }
        }
        
        // ========== CRUD ASSISTITI ==========
        
        async function viewAssistito(id) {
            try {
                const response = await fetch('/api/assistiti?id=' + id);
                const data = await response.json();
                
                if (data.success && data.assistiti && data.assistiti.length > 0) {
                    const assistito = data.assistiti[0];
                    
                    // Mostra modal dettagli assistito
                    alert("📋 Dettagli Assistito\\n\\n" +
                        'Nome: ' + (assistito.nome_assistito || '') + ' ' + (assistito.cognome_assistito || '') + "\\n" +
                        'Caregiver: ' + (assistito.nome_caregiver || 'N/A') + ' ' + (assistito.cognome_caregiver || '') + "\\n" +
                        'Parentela: ' + (assistito.parentela_caregiver || 'N/A') + "\\n" +
                        'IMEI: ' + (assistito.imei || 'N/A') + "\\n" +
                        'Email: ' + (assistito.email || 'N/A') + "\\n" +
                        'Telefono: ' + (assistito.telefono || 'N/A') + "\\n" +
                        'Piano: ' + (assistito.piano || 'BASE') + "\\n" +
                        'Contratto: ' + (assistito.codice_contratto || 'Nessuno') + "\\n" +
                        'Status: ' + (assistito.contratto_status || assistito.status || 'N/A')
                    );
                } else {
                    alert('❌ Assistito non trovato');
                }
            } catch (error) {
                alert('❌ Errore: ' + error.message);
            }
        }
        window.viewAssistito = viewAssistito;  // Esponi globalmente
        
        async function editAssistito(id) {
            try {
                const response = await fetch('/api/assistiti?id=' + id);
                const data = await response.json();
                
                if (data.success && data.assistiti && data.assistiti.length > 0) {
                    const assistito = data.assistiti[0];
                    
                    // Richiedi nuovi dati
                    const nuovoNome = prompt('Nome Assistito:', assistito.nome_assistito || '');
                    if (!nuovoNome) return;
                    
                    const nuovoCognome = prompt('Cognome Assistito:', assistito.cognome_assistito || '');
                    if (!nuovoCognome) return;
                    
                    const nuovaEmail = prompt('Email:', assistito.email || '');
                    const nuovoTelefono = prompt('Telefono:', assistito.telefono || '');
                    const nuovoIMEI = prompt('IMEI Dispositivo:', assistito.imei || '');
                    
                    const caregiverNome = prompt('Nome Caregiver:', assistito.nome_caregiver || '');
                    const caregiverCognome = prompt('Cognome Caregiver:', assistito.cognome_caregiver || '');
                    const parentela = prompt('Parentela Caregiver:', assistito.parentela_caregiver || '');
                    
                    // Aggiorna
                    const updateResponse = await fetch(\`/api/assistiti/\${id}\`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            nome_assistito: nuovoNome,
                            cognome_assistito: nuovoCognome,
                            nome_caregiver: caregiverNome,
                            cognome_caregiver: caregiverCognome,
                            parentela_caregiver: parentela,
                            email: nuovaEmail,
                            telefono: nuovoTelefono,
                            imei: nuovoIMEI
                        })
                    });
                    
                    const result = await updateResponse.json();
                    
                    if (result.success) {
                        alert('✅ Assistito aggiornato con successo!');
                        loadDashboardData(); // Ricarica dashboard
                    } else {
                        alert('❌ Errore: ' + result.error);
                    }
                } else {
                    alert('❌ Assistito non trovato');
                }
            } catch (error) {
                alert('❌ Errore: ' + error.message);
            }
        }
        window.editAssistito = editAssistito;  // Esponi globalmente
        
        async function deleteAssistito(id, nome) {
            if (!confirm(\`⚠️ Sei sicuro di voler eliminare l'assistito \${nome}?\\n\\nQuesta azione non può essere annullata!\`)) {
                return;
            }
            
            try {
                const response = await fetch(\`/api/assistiti/\${id}\`, {
                    method: 'DELETE'
                });
                
                const result = await response.json();
                
                if (result.success) {
                    alert('✅ Assistito ' + nome + ' eliminato con successo!');
                    loadDashboardData(); // Ricarica dashboard
                } else {
                    alert('❌ Errore: ' + result.error);
                }
            } catch (error) {
                alert('❌ Errore: ' + error.message);
            }
        }
        window.deleteAssistito = deleteAssistito;  // Esponi globalmente
        
        async function nuovoAssistito() {
            // Reset form
            const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val || ''; };
            setVal('newAssistitoNome', '');
            setVal('newAssistitoCognome', '');
            setVal('newAssistitoEmail', '');
            setVal('newAssistitoTelefono', '');
            setVal('newAssistitoIMEI', '');
            setVal('newAssistitoServizio', 'eCura PRO');
            setVal('newAssistitoPiano', 'AVANZATO');
            setVal('newAssistitoNomeCaregiver', '');
            setVal('newAssistitoCognomeCaregiver', '');
            setVal('newAssistitoParentela', '');
            setVal('newAssistitoLeadId', '');
            // Apri modal
            const modal = document.getElementById('newAssistitoModal');
            if (modal) {
                modal.classList.remove('hidden');
                document.body.style.overflow = 'hidden';
            }
        }
        window.nuovoAssistito = nuovoAssistito;
        
        async function saveNewAssistito() {
            const nome = document.getElementById('newAssistitoNome')?.value?.trim();
            const cognome = document.getElementById('newAssistitoCognome')?.value?.trim();
            const email = document.getElementById('newAssistitoEmail')?.value?.trim() || '';
            const telefono = document.getElementById('newAssistitoTelefono')?.value?.trim() || '';
            const imei = document.getElementById('newAssistitoIMEI')?.value?.trim() || '';
            const servizio = document.getElementById('newAssistitoServizio')?.value || 'eCura PRO';
            const piano = document.getElementById('newAssistitoPiano')?.value || 'AVANZATO';
            const nomeCaregiver = document.getElementById('newAssistitoNomeCaregiver')?.value?.trim() || '';
            const cognomeCaregiver = document.getElementById('newAssistitoCognomeCaregiver')?.value?.trim() || '';
            const parentela = document.getElementById('newAssistitoParentela')?.value?.trim() || '';
            const leadId = document.getElementById('newAssistitoLeadId')?.value?.trim() || '';
            
            if (!nome || !cognome) {
                alert('⚠️ Nome e Cognome sono obbligatori!');
                return;
            }
            
            try {
                const response = await fetch('/api/assistiti', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        nome, cognome,
                        nome_assistito: nome,
                        cognome_assistito: cognome,
                        email, telefono,
                        imei: imei || undefined,
                        servizio, piano,
                        nome_caregiver: nomeCaregiver,
                        cognome_caregiver: cognomeCaregiver,
                        parentela_caregiver: parentela,
                        lead_id: leadId || undefined,
                        status: 'ATTIVO'
                    })
                });
                const result = await response.json();
                if (result.success) {
                    alert('✅ Assistito ' + nome + ' ' + cognome + ' creato con successo!');
                    closeModal('newAssistitoModal');
                    loadDashboardData();
                } else {
                    alert('❌ Errore: ' + (result.error || 'Errore sconosciuto'));
                }
            } catch (error) {
                alert('❌ Errore: ' + error.message);
            }
        }
        window.saveNewAssistito = saveNewAssistito;
    </script>

    <!-- MODAL: NEW LEAD - Form Stile eCura.it -->
    <div id="newLeadModal" class="hidden fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div class="bg-white rounded-xl shadow-2xl max-w-4xl w-full mx-4 max-h-[95vh] overflow-hidden">
            
            <!-- HEADER -->
            <div style="background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)" class="text-white px-8 py-6 rounded-t-xl">
                <div class="flex justify-between items-center">
                    <div>
                        <h2 class="text-2xl font-bold mb-1">Richiedi il tuo servizio eCura</h2>
                        <p class="text-blue-100 text-sm">Compila il form per ricevere brochure e contratto personalizzato</p>
                    </div>
                    <button onclick="closeModal('newLeadModal')" class="text-white hover:text-gray-200 text-3xl leading-none">&times;</button>
                </div>
            </div>
            
            <!-- FORM CONTENT -->
            <div class="p-8 overflow-y-auto" style="max-height: calc(95vh - 180px)">
                <form id="newLeadForm" class="space-y-8">
                    <!-- Hidden field per gestire edit mode -->
                    <input type="hidden" id="isEditMode" value="">
                    
                    <!-- STEP 1: CHI SEI -->
                    <div class="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border-l-4 border-blue-500">
                        <h3 class="text-xl font-bold text-gray-800 mb-1 flex items-center">
                            <span class="bg-blue-500 text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">1</span>
                            Chi sei?
                        </h3>
                        <p class="text-gray-600 text-sm mb-4 ml-11">I tuoi dati di contatto</p>
                        
                        <div class="grid md:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-sm font-semibold text-gray-700 mb-2">Nome *</label>
                                <input type="text" id="newNome" required 
                                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                                    placeholder="Mario">
                            </div>
                            <div>
                                <label class="block text-sm font-semibold text-gray-700 mb-2">Cognome *</label>
                                <input type="text" id="newCognome" required 
                                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                                    placeholder="Rossi">
                            </div>
                            <div>
                                <label class="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                                <input type="email" id="newEmail" required 
                                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                                    placeholder="mario.rossi@example.com">
                            </div>
                            <div>
                                <label class="block text-sm font-semibold text-gray-700 mb-2">Telefono *</label>
                                <input type="tel" id="newTelefono" required 
                                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                                    placeholder="+39 333 1234567">
                            </div>
                            <div class="md:col-span-2">
                                <label class="block text-sm font-semibold text-gray-700 mb-2">Indirizzo Richiedente</label>
                                <input type="text" id="newIndirizzoIntestatario"
                                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                                    placeholder="Via Roma 123">
                            </div>
                            <div>
                                <label class="block text-sm font-semibold text-gray-700 mb-2">CAP</label>
                                <input type="text" id="newCapIntestatario" maxlength="5"
                                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                                    placeholder="20121">
                            </div>
                            <div>
                                <label class="block text-sm font-semibold text-gray-700 mb-2">Città</label>
                                <input type="text" id="newCittaIntestatario"
                                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                                    placeholder="Milano">
                            </div>
                            <div>
                                <label class="block text-sm font-semibold text-gray-700 mb-2">Provincia</label>
                                <input type="text" id="newProvinciaIntestatario" maxlength="2"
                                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition uppercase"
                                    placeholder="MI">
                            </div>
                            <div>
                                <label class="block text-sm font-semibold text-gray-700 mb-2">Nazione</label>
                                <input type="text" id="newNazioneIntestatario"
                                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                                    placeholder="Italia" value="Italia">
                            </div>
                            <div>
                                <label class="block text-sm font-semibold text-gray-700 mb-2">Codice Fiscale Richiedente</label>
                                <input type="text" id="newCFRichiedente" maxlength="16"
                                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition uppercase"
                                    placeholder="RSSMRA85M01H501X">
                                <p class="text-xs text-gray-500 mt-1">Obbligatorio quando il contratto è intestato al richiedente</p>
                            </div>
                        </div>
                    </div>

                    <!-- STEP 2: PER CHI È IL SERVIZIO -->
                    <div class="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6 border-l-4 border-green-500">
                        <h3 class="text-xl font-bold text-gray-800 mb-1 flex items-center">
                            <span class="bg-green-500 text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">2</span>
                            Per chi è il servizio?
                        </h3>
                        <p class="text-gray-600 text-sm mb-4 ml-11">Dati anagrafici completi dell'assistito</p>
                        
                        <div class="grid md:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-sm font-semibold text-gray-700 mb-2">Nome Assistito</label>
                                <input type="text" id="newNomeAssistito" 
                                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                                    placeholder="Giuseppe">
                            </div>
                            <div>
                                <label class="block text-sm font-semibold text-gray-700 mb-2">Cognome Assistito</label>
                                <input type="text" id="newCognomeAssistito" 
                                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                                    placeholder="Rossi">
                            </div>
                            <div>
                                <label class="block text-sm font-semibold text-gray-700 mb-2">Luogo di Nascita</label>
                                <input type="text" id="newLuogoNascita" 
                                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                                    placeholder="Milano">
                            </div>
                            <div>
                                <label class="block text-sm font-semibold text-gray-700 mb-2">Data di Nascita</label>
                                <input type="text" id="newDataNascita" 
                                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                                    placeholder="15/03/1950"
                                    onblur="calculateAge()" onchange="calculateAge()">
                                <div id="etaCalcolata" class="text-sm text-gray-500 mt-1"></div>
                            </div>
                            <div class="md:col-span-2">
                                <label class="block text-sm font-semibold text-gray-700 mb-2">Indirizzo Completo</label>
                                <input type="text" id="newIndirizzoAssistito" 
                                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                                    placeholder="Via Roma 123">
                            </div>
                            <div>
                                <label class="block text-sm font-semibold text-gray-700 mb-2">CAP</label>
                                <input type="text" id="newCapAssistito" maxlength="5"
                                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                                    placeholder="20121">
                            </div>
                            <div>
                                <label class="block text-sm font-semibold text-gray-700 mb-2">Città</label>
                                <input type="text" id="newCittaAssistito" 
                                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                                    placeholder="Milano">
                            </div>
                            <div>
                                <label class="block text-sm font-semibold text-gray-700 mb-2">Provincia</label>
                                <input type="text" id="newProvinciaAssistito" maxlength="2"
                                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition uppercase"
                                    placeholder="MI">
                            </div>
                            <div>
                                <label class="block text-sm font-semibold text-gray-700 mb-2">Nazione</label>
                                <input type="text" id="newNazioneAssistito"
                                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                                    placeholder="Italia" value="Italia">
                            </div>
                            <div>
                                <label class="block text-sm font-semibold text-gray-700 mb-2">Codice Fiscale</label>
                                <input type="text" id="newCodiceFiscale" maxlength="16"
                                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition uppercase"
                                    placeholder="RSSGPP50C15F205X">
                            </div>
                        </div>
                        
                        <!-- CONDIZIONI DI SALUTE -->
                        <div class="mt-6">
                            <label class="block text-sm font-semibold text-gray-700 mb-2">
                                <i class="fas fa-notes-medical text-green-600 mr-2"></i>
                                Condizioni di salute
                            </label>
                            <textarea id="newCondizioniSalute" rows="3"
                                class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                                placeholder="Descrivere eventuali patologie, allergie, limitazioni motorie o altre informazioni mediche rilevanti per il servizio..."></textarea>
                            <p class="text-xs text-gray-500 mt-1">
                                Queste informazioni aiutano a personalizzare il servizio e garantire un'assistenza adeguata
                            </p>
                        </div>
                        
                        <!-- INTESTATARIO CONTRATTO -->
                        <div class="mt-6 p-4 bg-yellow-50 border-2 border-yellow-300 rounded-lg">
                            <label class="block text-sm font-semibold text-gray-700 mb-3">
                                <i class="fas fa-file-signature text-yellow-600 mr-2"></i>
                                Intestatario Contratto *
                            </label>
                            <div class="flex gap-4">
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" id="newIntestatarioRichiedente" name="intestatario" value="richiedente" checked
                                        class="w-5 h-5 text-yellow-600 focus:ring-yellow-500 focus:ring-2">
                                    <span class="ml-3 text-gray-700 font-medium">
                                        📝 Richiedente
                                        <span class="block text-xs text-gray-500">Il contratto sarà intestato a te</span>
                                    </span>
                                </label>
                                <label class="flex items-center cursor-pointer">
                                    <input type="radio" id="newIntestatarioAssistito" name="intestatario" value="assistito"
                                        class="w-5 h-5 text-yellow-600 focus:ring-yellow-500 focus:ring-2">
                                    <span class="ml-3 text-gray-700 font-medium">
                                        👴 Assistito
                                        <span class="block text-xs text-gray-500">Il contratto sarà intestato all'assistito</span>
                                    </span>
                                </label>
                            </div>
                        </div>
                    </div>

                    <!-- INDIRIZZO DI SPEDIZIONE DISPOSITIVO -->
                    <div class="mt-6 p-4 bg-orange-50 border-2 border-orange-200 rounded-lg" id="spedSectionForm">
                        <label class="block text-sm font-semibold text-gray-700 mb-3">
                            📦 Indirizzo di Spedizione Dispositivo
                            <span class="block text-xs text-gray-500 font-normal mt-0.5">Dove vuoi ricevere il dispositivo? (lascia vuoto = indirizzo assistito)</span>
                        </label>
                        <div class="grid grid-cols-2 gap-3">
                            <div class="col-span-2">
                                <label class="block text-xs font-medium text-gray-600 mb-1">Nome destinatario spedizione</label>
                                <input type="text" id="newSpedNome"
                                    class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
                                    placeholder="Es: Mario Rossi (se diverso dall'assistito)">
                            </div>
                            <div class="col-span-2">
                                <label class="block text-xs font-medium text-gray-600 mb-1">Indirizzo</label>
                                <input type="text" id="newSpedIndirizzo"
                                    class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
                                    placeholder="Via / Piazza / Corso...">
                            </div>
                            <div>
                                <label class="block text-xs font-medium text-gray-600 mb-1">CAP</label>
                                <input type="text" id="newSpedCap" maxlength="5"
                                    class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
                                    placeholder="00000">
                            </div>
                            <div>
                                <label class="block text-xs font-medium text-gray-600 mb-1">Città</label>
                                <input type="text" id="newSpedCitta"
                                    class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
                                    placeholder="Città">
                            </div>
                            <div>
                                <label class="block text-xs font-medium text-gray-600 mb-1">Provincia</label>
                                <input type="text" id="newSpedProvincia" maxlength="2"
                                    class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-400 focus:border-orange-400 uppercase"
                                    placeholder="MI">
                            </div>
                            <div class="col-span-2">
                                <label class="block text-xs font-medium text-gray-600 mb-1">Nazione</label>
                                <input type="text" id="newSpedNazione"
                                    class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
                                    placeholder="Italia" value="Italia">
                            </div>
                        </div>
                        <p class="text-xs text-orange-700 mt-2">⚠️ Compilare solo se l'indirizzo di spedizione è diverso dall'indirizzo dell'assistito e dal richiedente già presenti nel sistema.</p>
                    </div>

                    <!-- STEP 3: QUALE SERVIZIO VUOI -->
                    <div class="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6 border-l-4 border-purple-500">
                        <h3 class="text-xl font-bold text-gray-800 mb-1 flex items-center">
                            <span class="bg-purple-500 text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">3</span>
                            Quale servizio vuoi?
                        </h3>
                        <p class="text-gray-600 text-sm mb-4 ml-11">Scegli il servizio e il piano più adatto</p>
                        
                        <div class="grid md:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-sm font-semibold text-gray-700 mb-2">Servizio eCura *</label>
                                <select id="newServizio" required onchange="updatePrices()"
                                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition bg-white">
                                    <option value="">Seleziona servizio...</option>
                                    <option value="eCura FAMILY">eCura FAMILY</option>
                                    <option value="eCura PRO" selected>eCura PRO</option>
                                    <option value="eCura PREMIUM">eCura PREMIUM</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-sm font-semibold text-gray-700 mb-2">Piano *</label>
                                <select id="newPiano" required onchange="updatePrices()"
                                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition bg-white">
                                    <option value="BASE">Piano BASE - €480/anno (rinnovo €200/anno)</option>
                                    <option value="AVANZATO">Piano AVANZATO - €840/anno (rinnovo €600/anno)</option>
                                </select>
                                <p class="text-xs text-gray-500 mt-1" id="priceNote">
                                    I prezzi mostrati sono per il servizio eCura PRO. Il prezzo include dispositivo SiDLY Care PRO.
                                </p>
                            </div>
                            <div class="md:col-span-2">
                                <label class="block text-sm font-semibold text-gray-700 mb-2">Come ci hai conosciuto? *</label>
                                <select id="newCanale" required 
                                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition bg-white">
                                    <option value="">Seleziona fonte...</option>
                                    <optgroup label="— Form eCura (web) —">
                                        <!-- value = "fonte|canale_acquisizione|dettaglio_fonte" -->
                                        <option value="ecura|GOOGLE|FORM">🔍 eCura — Google (organico)</option>
                                        <option value="ecura|META|FORM">📘 eCura — Meta (FB/IG)</option>
                                        <option value="ecura|DIRETTO|FORM">🔗 eCura — Diretto</option>
                                        <option value="ecura|ALTRO|FORM">📎 eCura — Altro</option>
                                    </optgroup>
                                    <optgroup label="— Landing Page eCura —">
                                        <option value="ecura|GOOGLE|ecura_landing">🔍 Landing — Google</option>
                                        <option value="ecura|META|ecura_landing">📘 Landing — Meta (FB/IG)</option>
                                        <option value="ecura|DIRETTO|ecura_landing">🔗 Landing — Diretto</option>
                                        <option value="ecura|ALTRO|ecura_landing">📎 Landing — Altro</option>
                                    </optgroup>
                                    <optgroup label="— Partner / B2B —">
                                        <option value="Privati IRBEMA||">Privati IRBEMA</option>
                                        <option value="B2B IRBEMA||">B2B IRBEMA</option>
                                        <option value="AON||">AON</option>
                                        <option value="NETWORKING||">NETWORKING</option>
                                    </optgroup>
                                    <optgroup label="— Referral / Passaparola —">
                                        <option value="Passaparola||">Passaparola (cliente/familiare)</option>
                                        <option value="Medico di base||">Medico di base</option>
                                        <option value="Farmacia||">Farmacia</option>
                                        <option value="Assistente sociale||">Assistente sociale</option>
                                    </optgroup>
                                    <optgroup label="— Altro —">
                                        <option value="Sito www.eCura.it||">Sito www.eCura.it</option>
                                        <option value="Sito web Medica GB||">Sito web Medica GB</option>
                                        <option value="Fiera / Evento||">Fiera / Evento</option>
                                        <option value="Form Contattaci||">Form Contattaci</option>
                                        <option value="Telefonata diretta||">Telefonata diretta</option>
                                        <option value="Inserimento manuale operatore||">Inserimento manuale operatore</option>
                                    </optgroup>
                                </select>
                            </div>
                        </div>
                    </div>

                    <!-- STEP 4: PREFERENZE -->
                    <div class="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-6 border-l-4 border-amber-500">
                        <h3 class="text-xl font-bold text-gray-800 mb-1 flex items-center">
                            <span class="bg-amber-500 text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">4</span>
                            Cosa vuoi ricevere?
                        </h3>
                        <p class="text-gray-600 text-sm mb-4 ml-11">Documenti e informazioni</p>
                        
                        <div class="space-y-3">
                            <label class="flex items-center p-4 bg-white rounded-lg border-2 border-gray-200 hover:border-amber-400 cursor-pointer transition">
                                <input type="checkbox" id="newVuoleBrochure" checked 
                                    class="mr-4 w-6 h-6 text-amber-600 border-2 border-gray-300 rounded focus:ring-amber-500">
                                <div class="flex-1">
                                    <div class="font-semibold text-gray-800">📚 Brochure Informativa</div>
                                    <div class="text-sm text-gray-600">Ricevi via email la brochure con tutte le caratteristiche del dispositivo associato al servizio scelto</div>
                                </div>
                            </label>
                            
                            <label class="flex items-center p-4 bg-white rounded-lg border-2 border-gray-200 hover:border-amber-400 cursor-pointer transition">
                                <input type="checkbox" id="newVuoleContratto" checked 
                                    class="mr-4 w-6 h-6 text-amber-600 border-2 border-gray-300 rounded focus:ring-amber-500">
                                <div class="flex-1">
                                    <div class="font-semibold text-gray-800">📋 Contratto Personalizzato</div>
                                    <div class="text-sm text-gray-600">Ricevi il contratto precompilato con i tuoi dati</div>
                                </div>
                            </label>
                            
                            <label class="flex items-center p-4 bg-white rounded-lg border-2 border-gray-200 hover:border-amber-400 cursor-pointer transition">
                                <input type="checkbox" id="newVuoleManuale" 
                                    class="mr-4 w-6 h-6 text-amber-600 border-2 border-gray-300 rounded focus:ring-amber-500">
                                <div class="flex-1">
                                    <div class="font-semibold text-gray-800">📖 Manuale Utente</div>
                                    <div class="text-sm text-gray-600">Guida all'utilizzo del dispositivo e dei servizi</div>
                                </div>
                            </label>
                        </div>
                    </div>

                    <!-- STEP 5: CONSENSI -->
                    <div class="bg-gradient-to-r from-gray-50 to-slate-50 rounded-lg p-6 border-l-4 border-gray-400">
                        <h3 class="text-xl font-bold text-gray-800 mb-1 flex items-center">
                            <span class="bg-gray-500 text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">5</span>
                            Privacy e Consensi
                        </h3>
                        <p class="text-gray-600 text-sm mb-4 ml-11">Informativa sul trattamento dei dati personali</p>
                        
                        <div class="space-y-3">
                            <label class="flex items-start p-4 bg-white rounded-lg border-2 border-green-200 cursor-pointer">
                                <input type="checkbox" id="newConsensoPrivacy" checked required 
                                    class="mr-4 mt-1 w-6 h-6 text-green-600 border-2 border-gray-300 rounded focus:ring-green-500">
                                <div class="flex-1">
                                    <div class="font-semibold text-gray-800">✅ Consenso Privacy *</div>
                                    <div class="text-sm text-gray-600">Acconsento al trattamento dei miei dati personali secondo la <a href="#" class="text-blue-600 hover:underline">Privacy Policy</a> (obbligatorio)</div>
                                </div>
                            </label>
                            
                            <label class="flex items-start p-4 bg-white rounded-lg border-2 border-gray-200 cursor-pointer hover:border-gray-400 transition">
                                <input type="checkbox" id="newConsensoMarketing" 
                                    class="mr-4 mt-1 w-6 h-6 text-blue-600 border-2 border-gray-300 rounded focus:ring-blue-500">
                                <div class="flex-1">
                                    <div class="font-semibold text-gray-800">📬 Comunicazioni Marketing</div>
                                    <div class="text-sm text-gray-600">Acconsento alla ricezione di comunicazioni commerciali e promozionali (facoltativo)</div>
                                </div>
                            </label>
                            
                            <label class="flex items-start p-4 bg-white rounded-lg border-2 border-gray-200 cursor-pointer hover:border-gray-400 transition">
                                <input type="checkbox" id="newConsensoTerze" 
                                    class="mr-4 mt-1 w-6 h-6 text-blue-600 border-2 border-gray-300 rounded focus:ring-blue-500">
                                <div class="flex-1">
                                    <div class="font-semibold text-gray-800">🤝 Comunicazione a Terze Parti</div>
                                    <div class="text-sm text-gray-600">Acconsento alla comunicazione dei miei dati a partner selezionati (facoltativo)</div>
                                </div>
                            </label>
                        </div>
                    </div>

                    <!-- NOTE OPZIONALI -->
                    <div>
                        <label class="block text-sm font-semibold text-gray-700 mb-2">💬 Note Aggiuntive (opzionale)</label>
                        <textarea id="newNote" rows="3" 
                            class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                            placeholder="Eventuali note o richieste particolari..."></textarea>
                    </div>

                </form>
                
                <!-- SEZIONE INTERAZIONI (solo in modalità EDIT) -->
                <div id="editInteractionsSection" class="hidden mt-6 border-t pt-6">
                    <h4 class="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                        💬 <span class="ml-2">Storico & Nuova Interazione</span>
                    </h4>
                    
                    <!-- Storico Interazioni -->
                    <div class="mb-4">
                        <h5 class="text-sm font-semibold text-gray-700 mb-2">📋 Storico Interazioni</h5>
                        <div id="editInteractionsList" class="max-h-48 overflow-y-auto bg-gray-50 rounded-lg p-3">
                            <p class="text-gray-500 text-xs text-center py-4">Caricamento...</p>
                        </div>
                    </div>
                    
                    <!-- Form Aggiungi Interazione -->
                    <div class="bg-blue-50 rounded-lg p-4 border border-blue-200">
                        <h5 class="text-sm font-semibold text-gray-700 mb-3">➕ Aggiungi Nuova Interazione</h5>
                        <div class="grid grid-cols-2 gap-3 mb-2">
                            <div>
                                <label class="block text-xs font-medium text-gray-700 mb-1">Tipo</label>
                                <select id="editInteractionTipo" class="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500">
                                    <option value="telefono">📞 Telefono</option>
                                    <option value="email">📧 Email</option>
                                    <option value="whatsapp">💬 WhatsApp</option>
                                    <option value="sms">📱 SMS</option>
                                    <option value="meeting">🤝 Meeting</option>
                                    <option value="videocall">📹 Videocall</option>
                                    <option value="nota">📝 Nota</option>
                                    <option value="follow-up">🔔 Follow-up</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-xs font-medium text-gray-700 mb-1">Operatore</label>
                                <select id="editInteractionOperatore" class="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500">
                                    <option value="Stefania Rocca">Stefania Rocca (SR)</option>
                                    <option value="Operatore Commerciale">Operatore Commerciale (OC)</option>
                                    <option value="Roberto Poggi">Roberto Poggi (RP)</option>
                                </select>
                            </div>
                        </div>
                        <div class="mb-2">
                            <label class="block text-xs font-medium text-gray-700 mb-1">Nota <span class="text-red-500">*</span></label>
                            <textarea id="editInteractionNota" rows="2" 
                                      class="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                                      placeholder="Descrivi cosa è successo..."></textarea>
                        </div>
                        <div class="mb-3">
                            <label class="block text-xs font-medium text-gray-700 mb-1">Azione</label>
                            <textarea id="editInteractionAzione" rows="2" 
                                      class="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                                      placeholder="Cosa fare successivamente? (opzionale)"></textarea>
                        </div>
                        <button onclick="addEditInteraction()" 
                                class="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium text-sm">
                            💾 Salva Interazione
                        </button>
                    </div>
                </div>
                
            </div>
            
            <!-- FOOTER BUTTONS -->
            <div class="bg-gray-50 px-8 py-6 rounded-b-xl border-t flex justify-between items-center">
                <div class="text-sm text-gray-600">
                    <span class="text-red-600">*</span> Campi obbligatori
                </div>
                <div class="flex gap-3">
                    <button type="button" onclick="closeModal('newLeadModal')" 
                        class="px-8 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition font-semibold">
                        ❌ Annulla
                    </button>
                    <button type="button" id="submitLeadButton" onclick="saveNewLead()" 
                        class="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition font-semibold shadow-lg">
                        ✉️ Invia Richiesta
                    </button>
                </div>
            </div>
            
        </div>
    </div>

    <!-- MODAL: VIEW LEAD -->
    <div id="viewLeadModal" class="hidden fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
        <div class="bg-white rounded-lg shadow-2xl max-w-6xl w-full my-8">
            <div class="gradient-bg text-white px-6 py-4 rounded-t-lg flex justify-between items-center sticky top-0 z-10">
                <h3 class="text-xl font-bold">👁️ Visualizza Lead & Storico Interazioni</h3>
                <button onclick="closeModal('viewLeadModal')" class="text-white hover:text-gray-200 text-2xl">&times;</button>
            </div>
            <div class="p-6 max-h-[calc(100vh-8rem)] overflow-y-auto">
                <!-- Informazioni Lead -->
                <h4 class="text-base font-semibold text-gray-800 mb-3 border-b pb-2">📋 Informazioni Lead</h4>
                <div class="grid grid-cols-3 gap-3 mb-5">
                    <div>
                        <label class="block text-xs font-medium text-gray-700 mb-1">Lead ID</label>
                        <p id="viewLeadId" class="text-gray-900 font-mono text-xs bg-gray-50 p-2 rounded">-</p>
                    </div>
                    <div>
                        <label class="block text-xs font-medium text-gray-700 mb-1">Data Creazione</label>
                        <p id="viewData" class="text-gray-900 bg-gray-50 p-2 text-xs rounded">-</p>
                    </div>
                    <div>
                        <label class="block text-xs font-medium text-gray-700 mb-1">Contact Manager</label>
                        <p id="viewCM" class="text-gray-900 bg-blue-50 p-2 rounded font-semibold text-xs">-</p>
                    </div>
                    <div>
                        <label class="block text-xs font-medium text-gray-700 mb-1">Nome</label>
                        <p id="viewNome" class="text-gray-900 bg-gray-50 p-2 text-xs rounded">-</p>
                    </div>
                    <div>
                        <label class="block text-xs font-medium text-gray-700 mb-1">Cognome</label>
                        <p id="viewCognome" class="text-gray-900 bg-gray-50 p-2 text-xs rounded">-</p>
                    </div>
                    <div>
                        <label class="block text-xs font-medium text-gray-700 mb-1">Email</label>
                        <p id="viewEmail" class="text-gray-900 bg-gray-50 p-2 text-xs rounded truncate">-</p>
                    </div>
                    <div>
                        <label class="block text-xs font-medium text-gray-700 mb-1">Telefono</label>
                        <p id="viewTelefono" class="text-gray-900 bg-gray-50 p-2 text-xs rounded">-</p>
                    </div>
                    <div>
                        <label class="block text-xs font-medium text-gray-700 mb-1">Servizio</label>
                        <p id="viewServizio" class="text-gray-900 bg-blue-50 p-2 rounded font-semibold text-xs">-</p>
                    </div>
                    <div>
                        <label class="block text-xs font-medium text-gray-700 mb-1">Piano</label>
                        <p id="viewPiano" class="text-gray-900 bg-purple-50 p-2 rounded font-semibold text-xs">-</p>
                    </div>
                    <div class="col-span-2">
                        <label class="block text-xs font-medium text-gray-700 mb-1">IVA Applicabile</label>
                        <div id="viewIvaAgevolata" class="p-2 rounded">
                            <span class="text-xs text-gray-500">—</span>
                        </div>
                    </div>
                    <div class="col-span-2">
                        <label class="block text-xs font-medium text-gray-700 mb-1">📦 Indirizzo Spedizione Dispositivo</label>
                        <div class="flex items-center gap-2 flex-wrap">
                            <div id="viewSpedizione" class="p-2 rounded">
                                <span class="text-xs text-gray-500">—</span>
                            </div>
                            <button id="toggleSpedizioneBtn" class="px-3 py-1 bg-orange-600 text-white text-xs rounded-lg hover:bg-orange-700 transition font-medium whitespace-nowrap">
                                📦 Spedisci al Richiedente
                            </button>
                        </div>
                    </div>
                    <div class="col-span-3">
                        <label class="block text-xs font-medium text-gray-700 mb-1">Note</label>
                        <p id="viewNote" class="text-gray-900 bg-gray-50 p-2 rounded min-h-[50px] text-xs">-</p>
                    </div>
                </div>

                <!-- ═══ ASSISTITI AGGIUNTIVI ══════════════════════════════════════ -->
                <div class="mt-4 mb-4">
                    <div class="flex items-center justify-between mb-2 border-b pb-2">
                        <h4 class="text-base font-semibold text-gray-800">👥 Assistiti Aggiuntivi</h4>
                        <button onclick="toggleLeadAssistitiForm()" class="px-3 py-1 bg-indigo-600 text-white text-xs rounded-lg hover:bg-indigo-700 transition font-medium">
                            ➕ Aggiungi Assistito
                        </button>
                    </div>

                    <!-- Form aggiunta/modifica assistito (collapsible) -->
                    <div id="assistitoFormPanel" class="hidden mb-3 p-3 bg-indigo-50 border border-indigo-200 rounded-lg">
                        <h5 id="assistitoFormTitle" class="text-sm font-semibold text-indigo-800 mb-2">➕ Nuovo Assistito</h5>
                        <input type="hidden" id="assistitoEditId" value="">
                        <div class="grid grid-cols-2 gap-2 mb-2">
                            <div>
                                <label class="block text-xs font-medium text-gray-700 mb-1">Nome <span class="text-red-500">*</span></label>
                                <input id="assNome" type="text" class="w-full border border-gray-300 rounded px-2 py-1 text-xs" placeholder="Nome">
                            </div>
                            <div>
                                <label class="block text-xs font-medium text-gray-700 mb-1">Cognome <span class="text-red-500">*</span></label>
                                <input id="assCognome" type="text" class="w-full border border-gray-300 rounded px-2 py-1 text-xs" placeholder="Cognome">
                            </div>
                            <div>
                                <label class="block text-xs font-medium text-gray-700 mb-1">Codice Fiscale</label>
                                <input id="assCF" type="text" class="w-full border border-gray-300 rounded px-2 py-1 text-xs uppercase" placeholder="RSSMRA80A01H501Z" maxlength="16">
                            </div>
                            <div>
                                <label class="block text-xs font-medium text-gray-700 mb-1">Data Nascita</label>
                                <input id="assDataNascita" type="date" class="w-full border border-gray-300 rounded px-2 py-1 text-xs">
                            </div>
                            <div class="col-span-2">
                                <label class="block text-xs font-medium text-gray-700 mb-1">Luogo Nascita</label>
                                <input id="assLuogoNascita" type="text" class="w-full border border-gray-300 rounded px-2 py-1 text-xs" placeholder="Città (Prov)">
                            </div>
                            <div class="col-span-2">
                                <label class="block text-xs font-medium text-gray-700 mb-1">Indirizzo</label>
                                <input id="assIndirizzo" type="text" class="w-full border border-gray-300 rounded px-2 py-1 text-xs" placeholder="Via/Piazza, Civico">
                            </div>
                            <div>
                                <label class="block text-xs font-medium text-gray-700 mb-1">CAP</label>
                                <input id="assCap" type="text" class="w-full border border-gray-300 rounded px-2 py-1 text-xs" placeholder="00000" maxlength="5">
                            </div>
                            <div>
                                <label class="block text-xs font-medium text-gray-700 mb-1">Città</label>
                                <input id="assCitta" type="text" class="w-full border border-gray-300 rounded px-2 py-1 text-xs" placeholder="Città">
                            </div>
                            <div>
                                <label class="block text-xs font-medium text-gray-700 mb-1">Provincia</label>
                                <input id="assProvincia" type="text" class="w-full border border-gray-300 rounded px-2 py-1 text-xs uppercase" placeholder="RM" maxlength="2">
                            </div>
                            <div>
                                <label class="block text-xs font-medium text-gray-700 mb-1">Nazione</label>
                                <input id="assNazione" type="text" class="w-full border border-gray-300 rounded px-2 py-1 text-xs" placeholder="Italia" value="Italia">
                            </div>
                            <div>
                                <label class="block text-xs font-medium text-gray-700 mb-1">📦 Spedizione a</label>
                                <select id="assSpedizione" class="w-full border border-gray-300 rounded px-2 py-1 text-xs">
                                    <option value="questo">Questo assistito</option>
                                    <option value="richiedente">Richiedente/Lead</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-xs font-medium text-gray-700 mb-1">📄 Intestatario contratto</label>
                                <select id="assIntestatario" class="w-full border border-gray-300 rounded px-2 py-1 text-xs">
                                    <option value="assistito">Questo assistito</option>
                                    <option value="richiedente">Richiedente/Lead</option>
                                </select>
                            </div>
                            <div class="col-span-2">
                                <label class="block text-xs font-medium text-gray-700 mb-1">Note</label>
                                <textarea id="assNote" class="w-full border border-gray-300 rounded px-2 py-1 text-xs" rows="2" placeholder="Note aggiuntive..."></textarea>
                            </div>
                        </div>
                        <div class="flex gap-2 justify-end">
                            <button onclick="cancelLeadAssistitoForm()" class="px-3 py-1 bg-gray-400 text-white text-xs rounded hover:bg-gray-500 transition">Annulla</button>
                            <button onclick="saveLeadAssistito()" class="px-3 py-1 bg-indigo-600 text-white text-xs rounded hover:bg-indigo-700 transition font-medium">💾 Salva</button>
                        </div>
                    </div>

                    <!-- Lista assistiti -->
                    <div id="leadAssistitiList" class="space-y-2">
                        <p class="text-gray-400 text-xs text-center py-3">Caricamento...</p>
                    </div>
                </div>
                <!-- ════════════════════════════════════════════════════════════════ -->

                <!-- Pagamento e rimborso carta (garanzia "soddisfatto o rimborsato" 30 giorni) -->
                <h4 class="text-base font-semibold text-gray-800 mb-3 border-b pb-2 mt-4">💳 Pagamento e rimborso</h4>
                <div id="rimborsiBox" class="mb-4 space-y-2">
                    <p class="text-gray-400 text-xs text-center py-2">Caricamento...</p>
                </div>

                <!-- Storico Interazioni (SOLO LETTURA) -->
                <h4 class="text-base font-semibold text-gray-800 mb-3 border-b pb-2 mt-4">💬 Storico Interazioni</h4>
                <div id="interactionsList" class="mb-4 max-h-96 overflow-y-auto">
                    <p class="text-gray-500 text-xs text-center py-4">Caricamento...</p>
                </div>

                <div class="bg-blue-50 border-l-4 border-blue-500 p-3 mb-4">
                    <p class="text-sm text-blue-800">
                        💡 <strong>Per aggiungere una nuova interazione</strong>, clicca sul bottone <strong>✏️ Modifica</strong> nella tabella.
                    </p>
                </div>

                <div class="flex flex-wrap gap-2 justify-between items-center pt-2 border-t">
                    <div class="flex flex-wrap gap-2">
                        <button id="toggleIvaBtn" class="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition font-medium">
                            ⚕️ Attiva IVA 4% Legge 104
                        </button>
                        <button id="toggleIvaEsenteBtn" class="px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition font-medium">
                            🏥 Attiva Esenzione IVA (0%)
                        </button>
                    </div>
                    <button onclick="closeModal('viewLeadModal')" class="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition text-sm">
                        Chiudi
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- MODAL: SPEDIZIONE DISPOSITIVO -->
    <div id="spedModal" class="hidden fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div class="bg-white rounded-xl shadow-2xl w-full max-w-md">
            <div class="bg-orange-600 text-white px-6 py-4 rounded-t-xl flex justify-between items-center">
                <h3 class="text-lg font-bold">📦 Indirizzo di Spedizione Dispositivo</h3>
                <button onclick="closeModal('spedModal')" class="text-white hover:text-gray-200 text-2xl">&times;</button>
            </div>
            <div class="p-6">
                <input type="hidden" id="spedLeadId">
                <p class="text-sm text-gray-600 mb-4">Scegli dove spedire il dispositivo. Questa impostazione è indipendente dall'intestatario del contratto.</p>

                <!-- Opzioni radio -->
                <div class="space-y-3 mb-4">
                    <label class="flex items-start gap-3 p-3 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-orange-300 transition">
                        <input type="radio" name="spedScelta" value="assistito" class="mt-0.5 text-orange-600" onchange="toggleSpedCustomFields()" checked>
                        <span>
                            <span class="block font-medium text-gray-800 text-sm">👴 Indirizzo Assistito <span class="text-xs text-gray-500 font-normal">(default)</span></span>
                            <span class="block text-xs text-gray-500">Usa l'indirizzo dell'assistito già presente nel sistema</span>
                        </span>
                    </label>
                    <label class="flex items-start gap-3 p-3 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-orange-300 transition">
                        <input type="radio" name="spedScelta" value="richiedente" class="mt-0.5 text-orange-600" onchange="toggleSpedCustomFields()">
                        <span>
                            <span class="block font-medium text-gray-800 text-sm">👤 Indirizzo Richiedente/Lead</span>
                            <span class="block text-xs text-gray-500">Usa l'indirizzo del richiedente già presente nel sistema</span>
                        </span>
                    </label>
                    <label class="flex items-start gap-3 p-3 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-orange-300 transition">
                        <input type="radio" name="spedScelta" value="custom" class="mt-0.5 text-orange-600" onchange="toggleSpedCustomFields()">
                        <span>
                            <span class="block font-medium text-gray-800 text-sm">📝 Altro indirizzo</span>
                            <span class="block text-xs text-gray-500">Inserisci un indirizzo di spedizione diverso</span>
                        </span>
                    </label>
                </div>

                <!-- Campi indirizzo custom (visibili solo se "Altro") -->
                <div id="spedCustomFields" class="hidden space-y-3 p-3 bg-orange-50 border border-orange-200 rounded-lg mb-4">
                    <div>
                        <label class="block text-xs font-medium text-gray-700 mb-1">Nome destinatario</label>
                        <input type="text" id="spedModalNome" class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-400" placeholder="Nome e Cognome">
                    </div>
                    <div>
                        <label class="block text-xs font-medium text-gray-700 mb-1">Indirizzo <span class="text-red-500">*</span></label>
                        <input type="text" id="spedModalIndirizzo" class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-400" placeholder="Via / Piazza...">
                    </div>
                    <div class="grid grid-cols-3 gap-2">
                        <div>
                            <label class="block text-xs font-medium text-gray-700 mb-1">CAP</label>
                            <input type="text" id="spedModalCap" maxlength="5" class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-400" placeholder="00000">
                        </div>
                        <div class="col-span-1">
                            <label class="block text-xs font-medium text-gray-700 mb-1">Città</label>
                            <input type="text" id="spedModalCitta" class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-400" placeholder="Città">
                        </div>
                        <div>
                            <label class="block text-xs font-medium text-gray-700 mb-1">Prov.</label>
                            <input type="text" id="spedModalProvincia" maxlength="2" class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-400 uppercase" placeholder="MI">
                        </div>
                    </div>
                    <div class="mt-2">
                        <label class="block text-xs font-medium text-gray-700 mb-1">Nazione</label>
                        <input type="text" id="spedModalNazione" class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-400" placeholder="Italia" value="Italia">
                    </div>
                </div>

                <div class="flex gap-3 justify-end">
                    <button onclick="closeModal('spedModal')" class="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition text-sm">Annulla</button>
                    <button onclick="saveSpedizione()" class="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition text-sm font-medium">💾 Salva</button>
                </div>
            </div>
        </div>
    </div>

    <!-- MODAL: INTERACTIONS (Dedicated) -->
    <div id="interactionsModal" class="hidden fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
        <div class="bg-white rounded-lg shadow-2xl max-w-4xl w-full my-8">
            <div class="gradient-bg text-white px-6 py-4 rounded-t-lg flex justify-between items-center sticky top-0 z-10">
                <h3 class="text-xl font-bold">💬 Gestione Interazioni Lead</h3>
                <button onclick="closeModal('interactionsModal')" class="text-white hover:text-gray-200 text-2xl">&times;</button>
            </div>
            <div class="p-6 max-h-[calc(100vh-8rem)] overflow-y-auto">
                <!-- Info Lead (compatta) -->
                <div class="bg-blue-50 border-l-4 border-blue-500 p-3 mb-4 flex items-center justify-between">
                    <div>
                        <p class="font-semibold text-gray-800" id="intModalLeadName">-</p>
                        <p class="text-sm text-gray-600" id="intModalLeadContact">-</p>
                    </div>
                    <div class="text-right">
                        <p class="text-xs text-gray-500">Lead ID</p>
                        <p class="font-mono text-xs font-semibold text-gray-700" id="intModalLeadId">-</p>
                    </div>
                </div>

                <!-- Storico Interazioni -->
                <h4 class="text-base font-semibold text-gray-800 mb-3 border-b pb-2">📋 Storico Interazioni</h4>
                <div id="intModalInteractionsList" class="mb-6 max-h-64 overflow-y-auto bg-gray-50 rounded-lg p-3">
                    <p class="text-gray-500 text-xs text-center py-4">Caricamento...</p>
                </div>

                <!-- Form Nuova Interazione -->
                <h4 class="text-base font-semibold text-gray-800 mb-3 border-b pb-2">➕ Aggiungi Nuova Interazione</h4>
                <div class="bg-blue-50 rounded-lg p-4 border border-blue-200">
                    <div class="grid grid-cols-2 gap-3 mb-3">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">Tipo Interazione</label>
                            <select id="intModalTipo" class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                                <option value="telefono">📞 Telefono</option>
                                <option value="email">📧 Email</option>
                                <option value="whatsapp">💬 WhatsApp</option>
                                <option value="sms">📱 SMS</option>
                                <option value="meeting">🤝 Meeting</option>
                                <option value="videocall">📹 Videocall</option>
                                <option value="nota">📝 Nota</option>
                                <option value="follow-up">🔔 Follow-up</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">Operatore</label>
                            <select id="intModalOperatore" class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                                <option value="Stefania Rocca" selected>Stefania Rocca (SR)</option>
                                <option value="Operatore Commerciale">Operatore Commerciale (OC)</option>
                                <option value="Roberto Poggi">Roberto Poggi (RP)</option>
                            </select>
                        </div>
                    </div>
                    <div class="mb-3">
                        <label class="block text-sm font-medium text-gray-700 mb-1">Nota <span class="text-red-500">*</span></label>
                        <textarea id="intModalNota" rows="3" 
                                  class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                  placeholder="Descrivi cosa è successo durante il contatto..."></textarea>
                    </div>
                    <div class="mb-3">
                        <label class="block text-sm font-medium text-gray-700 mb-1">Azione da Intraprendere</label>
                        <textarea id="intModalAzione" rows="2" 
                                  class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                  placeholder="Cosa fare successivamente? (opzionale)"></textarea>
                    </div>
                    <button id="saveInteractionBtn" 
                            class="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium">
                        💾 Salva Interazione
                    </button>
                </div>

                <div class="flex justify-end pt-4 border-t mt-4">
                    <button id="closeInteractionsModalBtn" class="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition">
                        Chiudi
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- MODAL: EDIT LEAD -->
    <!-- editLeadModal rimosso - ora usa newLeadModal anche per edit -->

    ${autoImportScript}
</body>
</html>
`

export const data_dashboard = `<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="build-id" content="20260215-1012">
    <title>Data Dashboard - TeleMedCare V12.0</title>
  <link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon-180.png">
  <link rel="manifest" href="/manifest.json">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-title" content="eCura">
  <meta name="theme-color" content="#1d6ab9">
    <!-- Build: 2026-02-15 10:12 - Filtri + Fix Conteggi Servizi -->
    <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        * { font-family: 'Inter', sans-serif; }
        .gradient-bg { background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%); }
        .card-hover { transition: all 0.3s ease; }
        .card-hover:hover { transform: translateY(-2px); box-shadow: 0 10px 25px rgba(0,0,0,0.1); }
    </style>
</head>
<body class="bg-gray-50">
    <!-- Header -->
    <header class="gradient-bg text-white shadow-lg">
        <div class="container mx-auto px-6 py-4">
            <div class="flex items-center justify-between">
                <div class="flex items-center space-x-4">
                    <i class="fas fa-database text-3xl"></i>
                    <div>
                        <h1 class="text-2xl font-bold">Data Dashboard</h1>
                        <p class="text-blue-100">Centro dati completo con analytics e KPI aziendali</p>
                    </div>
                </div>
                <div class="flex space-x-4">
                    <a href="/" class="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg transition-all">
                        <i class="fas fa-home mr-2"></i>Home
                    </a>
                    <a href="/dashboard" class="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg transition-all">
                        <i class="fas fa-chart-line mr-2"></i>Dashboard
                    </a>
                    <a href="/admin/leads-dashboard" class="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg transition-all">
                        <i class="fas fa-users mr-2"></i>Leads
                    </a>
                </div>
            </div>
        </div>
    </header>

    <div class="container mx-auto px-6 py-8">
        <!-- KPI Principali -->
        <div class="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
            <div class="bg-white p-6 rounded-xl shadow-sm card-hover border-l-4 border-blue-500">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-gray-600 text-sm mb-1">Lead Totali</p>
                        <p class="text-3xl font-bold text-blue-600" id="kpiLeads">-</p>
                    </div>
                    <i class="fas fa-users text-3xl text-blue-500"></i>
                </div>
            </div>

            <div class="bg-white p-6 rounded-xl shadow-sm card-hover border-l-4 border-green-500">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-gray-600 text-sm mb-1">Contratti</p>
                        <p class="text-3xl font-bold text-green-600" id="kpiContracts">-</p>
                    </div>
                    <i class="fas fa-file-contract text-3xl text-green-500"></i>
                </div>
            </div>

            <div class="bg-white p-6 rounded-xl shadow-sm card-hover border-l-4 border-purple-500">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-gray-600 text-sm mb-1">Revenue YTD</p>
                        <p class="text-2xl font-bold text-purple-600" id="kpiRevenue">-</p>
                    </div>
                    <i class="fas fa-euro-sign text-3xl text-purple-500"></i>
                </div>
            </div>

            <div class="bg-white p-6 rounded-xl shadow-sm card-hover border-l-4 border-orange-500">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-gray-600 text-sm mb-1">Conv. Rate</p>
                        <p class="text-3xl font-bold text-orange-600" id="kpiConversion">-</p>
                    </div>
                    <i class="fas fa-percentage text-3xl text-orange-500"></i>
                </div>
            </div>

            <div class="bg-white p-6 rounded-xl shadow-sm card-hover border-l-4 border-red-500">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-gray-600 text-sm mb-1">AOV</p>
                        <p class="text-2xl font-bold text-red-600" id="kpiAov">-</p>
                    </div>
                    <i class="fas fa-chart-line text-3xl text-red-500"></i>
                </div>
            </div>
        </div>

        <!-- Metriche Servizi -->
        <div class="bg-white rounded-xl shadow-sm p-6 mb-8">
            <h3 class="text-lg font-bold text-gray-800 mb-6 flex items-center">
                <i class="fas fa-chart-bar text-blue-500 mr-2"></i>
                Performance per Servizio
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <!-- FAMILY -->
                <div class="border border-gray-200 rounded-lg p-4">
                    <div class="flex items-center justify-between mb-4">
                        <h4 class="font-bold text-blue-600">eCura FAMILY</h4>
                        <span class="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">SiDLY CARE PRO</span>
                    </div>
                    <div class="space-y-2">
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-600">Lead:</span>
                            <span class="font-bold" id="familyLeads">-</span>
                        </div>
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-600">Contratti:</span>
                            <span class="font-bold" id="familyContracts">-</span>
                        </div>
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-600">Revenue:</span>
                            <span class="font-bold text-green-600" id="familyRevenue">-</span>
                        </div>
                        <div class="pt-2 border-t">
                            <div class="text-xs text-gray-500 mb-1">BASE vs AVANZATO</div>
                            <div class="flex gap-2">
                                <div class="flex-1 bg-blue-100 rounded px-2 py-1 text-center">
                                    <div class="text-xs text-gray-600">BASE</div>
                                    <div class="font-bold text-sm" id="familyBase">-</div>
                                </div>
                                <div class="flex-1 bg-purple-100 rounded px-2 py-1 text-center">
                                    <div class="text-xs text-gray-600">AVANZ.</div>
                                    <div class="font-bold text-sm" id="familyAvanzato">-</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- PRO -->
                <div class="border border-gray-200 rounded-lg p-4">
                    <div class="flex items-center justify-between mb-4">
                        <h4 class="font-bold text-purple-600">eCura PRO</h4>
                        <span class="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">SiDLY CARE PRO</span>
                    </div>
                    <div class="space-y-2">
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-600">Lead:</span>
                            <span class="font-bold" id="proLeads">-</span>
                        </div>
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-600">Contratti:</span>
                            <span class="font-bold" id="proContracts">-</span>
                        </div>
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-600">Revenue:</span>
                            <span class="font-bold text-green-600" id="proRevenue">-</span>
                        </div>
                        <div class="pt-2 border-t">
                            <div class="text-xs text-gray-500 mb-1">BASE vs AVANZATO</div>
                            <div class="flex gap-2">
                                <div class="flex-1 bg-blue-100 rounded px-2 py-1 text-center">
                                    <div class="text-xs text-gray-600">BASE</div>
                                    <div class="font-bold text-sm" id="proBase">-</div>
                                </div>
                                <div class="flex-1 bg-purple-100 rounded px-2 py-1 text-center">
                                    <div class="text-xs text-gray-600">AVANZ.</div>
                                    <div class="font-bold text-sm" id="proAvanzato">-</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- PREMIUM -->
                <div class="border border-gray-200 rounded-lg p-4">
                    <div class="flex items-center justify-between mb-4">
                        <h4 class="font-bold text-green-600">eCura PREMIUM</h4>
                        <span class="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">SiDLY VITAL CARE</span>
                    </div>
                    <div class="space-y-2">
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-600">Lead:</span>
                            <span class="font-bold" id="premiumLeads">-</span>
                        </div>
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-600">Contratti:</span>
                            <span class="font-bold" id="premiumContracts">-</span>
                        </div>
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-600">Revenue:</span>
                            <span class="font-bold text-green-600" id="premiumRevenue">-</span>
                        </div>
                        <div class="pt-2 border-t">
                            <div class="text-xs text-gray-500 mb-1">BASE vs AVANZATO</div>
                            <div class="flex gap-2">
                                <div class="flex-1 bg-blue-100 rounded px-2 py-1 text-center">
                                    <div class="text-xs text-gray-600">BASE</div>
                                    <div class="font-bold text-sm" id="premiumBase">-</div>
                                </div>
                                <div class="flex-1 bg-purple-100 rounded px-2 py-1 text-center">
                                    <div class="text-xs text-gray-600">AVANZ.</div>
                                    <div class="font-bold text-sm" id="premiumAvanzato">-</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Contratti Recenti -->
        <div class="bg-white rounded-xl shadow-sm p-6">
            <h3 class="text-lg font-bold text-gray-800 mb-6 flex items-center">
                <i class="fas fa-file-contract text-green-500 mr-2"></i>
                Contratti
            </h3>
            
            <!-- Filtri Contratti -->
            <div class="mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                    <label class="block text-xs font-medium text-gray-700 mb-1">
                        <i class="fas fa-calendar mr-1"></i> Data Scadenza
                    </label>
                    <select id="filterScadenza" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                        <option value="">Tutte</option>
                        <option value="expired">Scaduti</option>
                        <option value="30">Prossimi 30 giorni</option>
                        <option value="60">Prossimi 60 giorni</option>
                        <option value="90">Prossimi 90 giorni</option>
                        <option value="180">Prossimi 6 mesi</option>
                    </select>
                </div>
                <div>
                    <label class="block text-xs font-medium text-gray-700 mb-1">
                        <i class="fas fa-user mr-1"></i> Cognome Cliente
                    </label>
                    <input 
                        type="text" 
                        id="filterCognome" 
                        placeholder="Cerca per cognome..."
                        class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>
                <div>
                    <label class="block text-xs font-medium text-gray-700 mb-1">
                        <i class="fas fa-check-circle mr-1"></i> Stato
                    </label>
                    <select id="filterStato" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                        <option value="">Tutti</option>
                        <option value="SIGNED">Firmato</option>
                        <option value="SENT">Inviato</option>
                        <option value="DRAFT">Bozza</option>
                    </select>
                </div>
                <div>
                    <label class="block text-xs font-medium text-gray-700 mb-1">
                        <i class="fas fa-mobile-alt mr-1"></i> Dispositivo
                    </label>
                    <select id="filterDispositivo" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                        <option value="">Tutti</option>
                        <option value="SIDLY VITAL CARE">SiDLY VITAL CARE</option>
                        <option value="SIDLY CARE PRO">SiDLY CARE PRO</option>
                    </select>
                </div>
            </div>

            <!-- Contatore risultati e reset filtri -->
            <div class="mb-4 flex items-center justify-between">
                <div class="text-sm text-gray-600">
                    <span id="contractsCount">0</span> contratti trovati
                </div>
                <div class="flex items-center gap-3">
                    <button 
                        id="resetFilters" 
                        class="text-sm text-blue-600 hover:text-blue-800 font-medium"
                        onclick="resetContractFilters()"
                    >
                        <i class="fas fa-redo mr-1"></i> Reset Filtri
                    </button>
                    <button
                        class="text-xs text-orange-600 hover:text-orange-800 font-medium border border-orange-300 rounded px-2 py-1"
                        title="Corregge email_sent=0 sui contratti rinnovo già inviati — usare se il bottone ✍️ non si attiva dopo aver inviato l'email"
                        onclick="fixRinnovoEmailSent()"
                    >
                        🔧 Fix DB rinnovi
                    </button>
                </div>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full">
                    <thead>
                        <tr class="border-b-2 border-gray-200 text-left">
                            <th class="pb-3 text-sm font-semibold text-gray-600">Codice</th>
                            <th class="pb-3 text-sm font-semibold text-gray-600">Cliente</th>
                            <th class="pb-3 text-sm font-semibold text-gray-600">Servizio</th>
                            <th class="pb-3 text-sm font-semibold text-gray-600">Piano</th>
                            <th class="pb-3 text-sm font-semibold text-gray-600">Dispositivo</th>
                            <th class="pb-3 text-sm font-semibold text-gray-600">Valore</th>
                            <th class="pb-3 text-sm font-semibold text-gray-600">Status</th>
                            <th class="pb-3 text-sm font-semibold text-gray-600">Data</th>
                            <th class="pb-3 text-sm font-semibold text-gray-600" title="Scadenza entro cui il contratto deve essere firmato (30 giorni dall'invio). Non è la durata del servizio.">Scad. firma ⓘ</th>
                            <th class="pb-3 text-sm font-semibold text-gray-600 text-center">Azioni</th>
                        </tr>
                    </thead>
                    <tbody id="contractsTable">
                        <tr>
                            <td colspan="9" class="py-8 text-center text-gray-400">
                                <i class="fas fa-spinner fa-spin text-3xl mb-2"></i>
                                <p>Caricamento contratti...</p>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>

    <script>
        // Helper function to escape HTML special characters
        function escapeHtml(text) {
            if (!text) return '';
            const map = {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#039;'
            };
            return String(text).replace(/[&<>"']/g, m => map[m]);
        }

        loadDataDashboard();
        // Alias usato dai pulsanti rinnovo dopo aggiornamento
        function loadContractsData() { loadDataDashboard(); }

        async function loadDataDashboard() {
            try {
                // Carica lead per servizio
                const leadsResponse = await fetch('/api/leads?limit=500');
                const leadsData = await leadsResponse.json();
                const leads = leadsData.leads || [];

                // Carica contratti
                const contractsResponse = await fetch('/api/contratti?limit=200');
                const contractsData = await contractsResponse.json();
                const allContracts = contractsData.contratti || [];
                
                // Salva TUTTI i contratti globalmente per i filtri (inclusi SENT)
                window.allContracts = allContracts;
                
                // Filtra SOLO contratti SIGNED per KPI e revenue
                const signedContracts = allContracts.filter(c => c.status === 'SIGNED');
                
                // Calcola KPI dai contratti FIRMATI
                const totalLeads = leads.length;
                const totalContracts = signedContracts.length;
                const totalRevenue = signedContracts.reduce((sum, c) => sum + (parseFloat(c.prezzo_totale) || 0), 0);
                const conversionRate = totalLeads > 0 ? ((totalContracts / totalLeads) * 100).toFixed(1) + '%' : '0%';
                const averageOrderValue = totalContracts > 0 ? (totalRevenue / totalContracts).toFixed(2) : '0';

                // Aggiorna KPI
                document.getElementById('kpiLeads').textContent = totalLeads;
                document.getElementById('kpiContracts').textContent = totalContracts;
                document.getElementById('kpiRevenue').textContent = \`€\${totalRevenue.toFixed(0)}\`;
                document.getElementById('kpiConversion').textContent = conversionRate;
                document.getElementById('kpiAov').textContent = \`€\${averageOrderValue}\`;

                // Analizza per servizio (LEADS + CONTRATTI SIGNED)
                const serviceData = analyzeByServiceWithContracts(leads, signedContracts);
                updateServiceMetrics(serviceData);

                // Mostra TUTTI i contratti nella tabella (inclusi SENT)
                renderContractsTable(allContracts);
                
                // Aggiungi event listeners per i filtri
                document.getElementById('filterScadenza').addEventListener('change', applyContractFilters);
                document.getElementById('filterCognome').addEventListener('input', applyContractFilters);
                document.getElementById('filterStato').addEventListener('change', applyContractFilters);
                document.getElementById('filterDispositivo').addEventListener('change', applyContractFilters);

            } catch (error) {
                console.error('Errore caricamento data dashboard:', error);
            }
        }

        function applyContractFilters() {
            console.log('🔍 [FILTER] applyContractFilters chiamata');
            
            const filters = {
                scadenza: document.getElementById('filterScadenza').value,
                cognome: document.getElementById('filterCognome').value.toLowerCase().trim(),
                stato: document.getElementById('filterStato').value,
                dispositivo: document.getElementById('filterDispositivo').value
            };

            console.log('🔍 [FILTER] Filtri attivi:', filters);

            let filtered = window.allContracts || [];
            console.log('🔍 [FILTER] Contratti totali:', filtered.length);

            // Filtro cognome - supporta multiple field names
            if (filters.cognome) {
                console.log('🔍 [FILTER] Applicando filtro cognome:', filters.cognome);
                filtered = filtered.filter(c => {
                    const cognome = (c.cliente_cognome || c.cognomeRichiedente || c.cognome_richiedente || '').toLowerCase();
                    const nome = (c.cliente_nome || c.nomeRichiedente || c.nome_richiedente || '').toLowerCase();
                    const fullName = \`\${nome} \${cognome}\`.toLowerCase();
                    return cognome.includes(filters.cognome) || nome.includes(filters.cognome) || fullName.includes(filters.cognome);
                });
                console.log('🔍 [FILTER] Dopo filtro cognome:', filtered.length);
            }

            // Filtro stato
            if (filters.stato) {
                console.log('🔍 [FILTER] Applicando filtro stato:', filters.stato);
                filtered = filtered.filter(c => c.status === filters.stato);
                console.log('🔍 [FILTER] Dopo filtro stato:', filtered.length);
            }

            // Filtro dispositivo - normalizza servizio
            if (filters.dispositivo) {
                console.log('🔍 [FILTER] Applicando filtro dispositivo:', filters.dispositivo);
                filtered = filtered.filter(c => {
                    const servizioNormalized = normalizeServizio(c.servizio || c.tipo_servizio);
                    const dispositivo = servizioNormalized === 'PREMIUM' ? 'SIDLY VITAL CARE' : 'SIDLY CARE PRO';
                    return dispositivo.includes(filters.dispositivo) || filters.dispositivo.includes(dispositivo);
                });
                console.log('🔍 [FILTER] Dopo filtro dispositivo:', filtered.length);
            }

            // Filtro data scadenza
            if (filters.scadenza) {
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                
                console.log('📅 [FILTER SCADENZA] ==========================================');
                console.log('📅 [FILTER SCADENZA] Filtro attivo:', filters.scadenza);
                console.log('📅 [FILTER SCADENZA] Oggi:', today.toISOString().split('T')[0]);
                console.log('📅 [FILTER SCADENZA] Contratti prima del filtro:', filtered.length);
                
                // Log TUTTE le date prima di filtrare
                console.log('📅 [FILTER SCADENZA] Date disponibili:');
                filtered.forEach((c, idx) => {
                    console.log(\`  [\${idx}] \${c.codice_contratto || c.id}: data_scadenza = "\${c.data_scadenza}" (tipo: \${typeof c.data_scadenza})\`);
                });
                
                filtered = filtered.filter(c => {
                    if (!c.data_scadenza) {
                        console.log('❌ [FILTER SCADENZA] Contratto senza data_scadenza:', c.codice_contratto);
                        return false;
                    }
                    
                    // Supporta diversi formati data
                    let scadenza;
                    if (typeof c.data_scadenza === 'string') {
                        // Prova parsing diretto ISO
                        scadenza = new Date(c.data_scadenza);
                        
                        // Se fallisce, prova a parsare manualmente DD/MM/YYYY o DD-MM-YYYY
                        if (isNaN(scadenza.getTime())) {
                            const parts = c.data_scadenza.split(/[\\/\\-]/);
                            if (parts.length === 3) {
                                // Assume DD/MM/YYYY o DD-MM-YYYY
                                const day = parseInt(parts[0]);
                                const month = parseInt(parts[1]) - 1;  // Month is 0-indexed
                                const year = parseInt(parts[2]);
                                scadenza = new Date(year, month, day);
                                console.log(\`🔄 [FILTER SCADENZA] Parsed manualmente: "\${c.data_scadenza}" → \${scadenza.toISOString().split('T')[0]}\`);
                            }
                        }
                    } else if (c.data_scadenza instanceof Date) {
                        scadenza = c.data_scadenza;
                    } else {
                        console.warn('⚠️ [FILTER SCADENZA] Formato data non riconosciuto:', c.data_scadenza, 'contratto:', c.codice_contratto);
                        return false;
                    }
                    
                    if (isNaN(scadenza.getTime())) {
                        console.warn('⚠️ [FILTER SCADENZA] Data invalida:', c.data_scadenza, 'contratto:', c.codice_contratto);
                        return false;
                    }
                    
                    scadenza.setHours(0, 0, 0, 0);
                    const diffTime = scadenza - today;
                    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

                    let match = false;
                    if (filters.scadenza === 'expired') {
                        match = diffDays < 0;
                    } else {
                        const days = parseInt(filters.scadenza);
                        match = diffDays >= 0 && diffDays <= days;
                    }

                    console.log(\`\${match ? '✅' : '❌'} [FILTER SCADENZA] \${c.codice_contratto}: scadenza=\${scadenza.toISOString().split('T')[0]}, giorni=\${diffDays}, match=\${match}\`);
                    return match;
                });
                
                console.log('📅 [FILTER SCADENZA] Contratti dopo filtro:', filtered.length);
                console.log('📅 [FILTER SCADENZA] ==========================================');
            }

            console.log('🎯 [FILTER] RENDERING', filtered.length, 'contratti');
            renderContractsTable(filtered);
        }

        function resetContractFilters() {
            document.getElementById('filterScadenza').value = '';
            document.getElementById('filterCognome').value = '';
            document.getElementById('filterStato').value = '';
            document.getElementById('filterDispositivo').value = '';
            renderContractsTable(window.allContracts || []);
        }

        function normalizeServizio(servizio) {
            if (!servizio) return null;
            const s = servizio.toUpperCase();
            if (s.includes('FAMILY')) return 'FAMILY';
            if (s.includes('PRO') && !s.includes('PREMIUM')) return 'PRO';
            if (s.includes('PREMIUM')) return 'PREMIUM';
            return null;
        }

        function analyzeByServiceWithContracts(leads, contracts) {
            const data = {
                FAMILY: { leads: 0, contracts: 0, base: 0, avanzato: 0, revenue: 0 },
                PRO: { leads: 0, contracts: 0, base: 0, avanzato: 0, revenue: 0 },
                PREMIUM: { leads: 0, contracts: 0, base: 0, avanzato: 0, revenue: 0 }
            };

            // Conta i lead per servizio
            leads.forEach(lead => {
                const servizioNormalized = normalizeServizio(lead.servizio);
                if (servizioNormalized && data[servizioNormalized]) {
                    data[servizioNormalized].leads++;
                }
            });

            // Conta i contratti per servizio
            contracts.forEach(contract => {
                const servizioNormalized = normalizeServizio(contract.servizio || contract.tipo_servizio);
                const piano = (contract.piano || contract.tipo_contratto || 'BASE').toUpperCase();
                const prezzo = parseFloat(contract.prezzo_totale) || 0;
                
                if (servizioNormalized && data[servizioNormalized]) {
                    data[servizioNormalized].contracts++;
                    data[servizioNormalized].revenue += prezzo;
                    
                    if (piano.includes('BASE')) {
                        data[servizioNormalized].base++;
                    } else if (piano.includes('AVANZATO')) {
                        data[servizioNormalized].avanzato++;
                    } else {
                        // Default to BASE if unknown
                        data[servizioNormalized].base++;
                    }
                }
            });

            return data;
        }

        function analyzeByService(leads) {
            const data = {
                FAMILY: { leads: 0, base: 0, avanzato: 0, revenue: 0 },
                PRO: { leads: 0, base: 0, avanzato: 0, revenue: 0 },
                PREMIUM: { leads: 0, base: 0, avanzato: 0, revenue: 0 }
            };

            const prezzi = {
                'FAMILY': { 'BASE': 390, 'AVANZATO': 690 },
                'PRO': { 'BASE': 480, 'AVANZATO': 840 },
                'PREMIUM': { 'BASE': 590, 'AVANZATO': 990 }
            };

            leads.forEach(lead => {
                const servizioNormalized = normalizeServizio(lead.servizio);
                const piano = lead.pacchetto || 'BASE';
                
                if (servizioNormalized && data[servizioNormalized]) {
                    data[servizioNormalized].leads++;
                    
                    if (piano === 'BASE') {
                        data[servizioNormalized].base++;
                    } else {
                        data[servizioNormalized].avanzato++;
                    }

                    if (lead.contratto_inviato && prezzi[servizioNormalized]?.[piano]) {
                        data[servizioNormalized].revenue += prezzi[servizioNormalized][piano];
                    }
                }
            });

            return data;
        }

        function updateServiceMetrics(data) {
            // FAMILY
            document.getElementById('familyLeads').textContent = data.FAMILY.leads;
            document.getElementById('familyContracts').textContent = data.FAMILY.contracts || (data.FAMILY.base + data.FAMILY.avanzato);
            document.getElementById('familyRevenue').textContent = \`€\${data.FAMILY.revenue.toFixed(0)}\`;
            document.getElementById('familyBase').textContent = data.FAMILY.base;
            document.getElementById('familyAvanzato').textContent = data.FAMILY.avanzato;

            // PRO
            document.getElementById('proLeads').textContent = data.PRO.leads;
            document.getElementById('proContracts').textContent = data.PRO.contracts || (data.PRO.base + data.PRO.avanzato);
            document.getElementById('proRevenue').textContent = \`€\${data.PRO.revenue.toFixed(0)}\`;
            document.getElementById('proBase').textContent = data.PRO.base;
            document.getElementById('proAvanzato').textContent = data.PRO.avanzato;

            // PREMIUM
            document.getElementById('premiumLeads').textContent = data.PREMIUM.leads;
            document.getElementById('premiumContracts').textContent = data.PREMIUM.contracts || (data.PREMIUM.base + data.PREMIUM.avanzato);
            document.getElementById('premiumRevenue').textContent = \`€\${data.PREMIUM.revenue.toFixed(0)}\`;
            document.getElementById('premiumBase').textContent = data.PREMIUM.base;
            document.getElementById('premiumAvanzato').textContent = data.PREMIUM.avanzato;
        }

        // ── Funzioni Rinnovo ────────────────────────────────────────────────────

        async function inviaRinnovo(leadId, codiceContrattoOriginale, clienteNome, ivaAgevolata, annoRinnovo, ivaEsente) {
            if (!leadId) { alert('❌ Lead ID mancante — impossibile inviare il rinnovo.'); return; }
            const ivaInfo = ivaEsente ? 'IVA 0% (Esente art. 10 n. 18 d.P.R. 633/1972)' : ivaAgevolata ? 'IVA 4% (Legge 104)' : 'IVA 22%';
            if (!confirm(\`🔄 Generare contratto RINNOVO per:\\n\\n📋 \${codiceContrattoOriginale}\\n👤 \${clienteNome}\\n📅 Anno \${annoRinnovo}\\n\\nIl contratto verrà creato ma l"email NON sarà ancora inviata.\\nPotrai verificare il link e poi inviare l"email manualmente.\\nAliquota IVA applicata: \${ivaInfo}.\`)) return;
            try {
                const resp = await fetch(\`/api/leads/\${leadId}/send-contract\`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                    body: JSON.stringify({
                        isRinnovo: true,
                        annoRinnovo: annoRinnovo,
                        codiceOriginale: codiceContrattoOriginale
                    })
                });
                const result = await resp.json();
                if (result.success && result.dryRun) {
                    // dryRun: mostra link per verifica prima di inviare email
                    const apri = confirm(
                        \`✅ Contratto creato: \${result.codiceRinnovo}\\n\\n\` +
                        \`🔗 Link firma:\\n\${result.firmaUrl}\\n\\n\` +
                        \`Premi OK per APRIRE il link e verificarlo.\\n\` +
                        \`Poi usa il pulsante "📧 Invia Email" in dashboard per inviarlo al cliente.\`
                    );
                    if (apri) window.open(result.firmaUrl, '_blank');
                    if (typeof loadContractsData === 'function') loadContractsData();
                } else if (result.success) {
                    alert(\`✅ Contratto di rinnovo inviato!\\n\\nCodice: \${result.codiceRinnovo}\\n\\n📧 Email con link di firma inviata al cliente.\`);
                    if (typeof loadContractsData === 'function') loadContractsData();
                } else {
                    alert('❌ Errore: ' + (result.error || result.details || 'Riprovare'));
                }
            } catch (err) {
                alert('❌ Errore di rete: ' + err.message);
            }
        }

        async function inviaEmailRinnovo(rinnovoId, codiceRinnovo, emailCliente) {
            if (!confirm(\`📧 Inviare l"email di rinnovo a \${emailCliente}?\\n\\nContratto: \${codiceRinnovo}\\n\\nL"email con il link di firma sarà inviata al cliente.\`)) return;
            try {
                const resp = await fetch(\`/api/contracts/\${rinnovoId}/send-rinnovo-email\`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include'
                });
                const result = await resp.json();
                if (result.success) {
                    alert(\`✅ Email inviata a \${result.emailInviataA}!\`);
                    if (typeof loadContractsData === 'function') loadContractsData();
                } else {
                    alert('❌ Errore: ' + (result.error || result.details || 'Riprovare'));
                }
            } catch (err) {
                alert('❌ Errore di rete: ' + err.message);
            }
        }

        async function segnaRinnovoCompletato(contractId, codiceContratto) {
            if (!confirm(\`✅ Segnare il rinnovo \${codiceContratto} come COMPLETATO?\\n\\nQuesta azione conferma che il contratto di rinnovo è stato firmato e la proforma pagata.\`)) return;
            try {
                const resp = await fetch(\`/api/contracts/\${contractId}/rinnovo-completato\`, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                    body: JSON.stringify({ completato: true })
                });
                const result = await resp.json();
                if (result.success) {
                    alert('✅ ' + result.message);
                    if (typeof loadContractsData === 'function') loadContractsData();
                } else {
                    alert('❌ Errore: ' + (result.error || 'Riprovare'));
                }
            } catch (err) {
                alert('❌ Errore di rete: ' + err.message);
            }
        }

        async function segnaRinnovoFirmato(rinnovoId, codiceRinnovo) {
            if (!confirm(\`✅ Segnare il rinnovo \${codiceRinnovo} come FIRMATO manualmente?\\n\\nUsa questa opzione se il cliente ha firmato fuori dal portale digitale.\`)) return;
            try {
                const resp = await fetch(\`/api/contracts/\${rinnovoId}/segna-firmato\`, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                    body: JSON.stringify({ status: 'SIGNED' })
                });
                const result = await resp.json();
                if (result.success) {
                    alert('✅ Rinnovo segnato come firmato!');
                    if (typeof loadContractsData === 'function') loadContractsData();
                } else {
                    alert('❌ Errore: ' + (result.error || 'Riprovare'));
                }
            } catch (err) {
                alert('❌ Errore di rete: ' + err.message);
            }
        }

        async function creaProformaRinnovo(rinnovoId, codiceRinnovo) {
            if (!confirm(\`📋 Creare la PROFORMA per il rinnovo \${codiceRinnovo}?\\n\\nLa proforma verrà creata ma l'email NON sarà ancora inviata.\\nPotrai inviarla nel passo successivo.\`)) return;
            try {
                const resp = await fetch(\`/api/contracts/\${rinnovoId}/crea-proforma-rinnovo\`, {
                    method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'include'
                });
                const result = await resp.json();
                if (result.success) {
                    alert(\`✅ Proforma creata: \${result.numeroProforma}\\nImporto: €\${result.prezzoTotale}\\n\\nOra usa il pulsante "📤 INVIA PROFORMA" per inviarla al cliente.\`);
                    if (typeof loadContractsData === 'function') loadContractsData();
                } else {
                    alert('❌ Errore: ' + (result.error || 'Riprovare'));
                }
            } catch (err) { alert('❌ Errore di rete: ' + err.message); }
        }

        async function inviaProformaRinnovo(rinnovoId, codiceRinnovo) {
            if (!confirm(\`📤 Inviare l'email con la PROFORMA per il rinnovo \${codiceRinnovo}?\`)) return;
            try {
                const resp = await fetch(\`/api/contracts/\${rinnovoId}/invia-proforma-rinnovo\`, {
                    method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'include'
                });
                const result = await resp.json();
                if (result.success) {
                    alert(\`✅ Proforma inviata a \${result.emailInviataA}!\`);
                    if (typeof loadContractsData === 'function') loadContractsData();
                } else {
                    alert('❌ Errore: ' + (result.error || result.message || 'Riprovare'));
                }
            } catch (err) { alert('❌ Errore di rete: ' + err.message); }
        }

        async function fixRinnovoEmailSent() {
            if (!confirm("🔧 Correggere il DB?\\n\\nImposta email_sent=1 su tutti i contratti rinnovo già inviati (status SENT o SIGNED) che hanno ancora email_sent=0.\\n\\nUsare se il bottone ✍️ non si attiva dopo aver inviato l'email.")) return;
            try {
                const resp = await fetch('/api/contracts/fix-email-sent', {
                    method: 'POST', credentials: 'include'
                });
                const result = await resp.json();
                if (result.success) {
                    alert('✅ ' + result.message + "\\n\\nRicarico la tabella...");
                    if (typeof loadContractsData === 'function') loadContractsData();
                } else {
                    alert('❌ Errore: ' + (result.error || 'Riprovare'));
                }
            } catch (err) { alert('❌ Errore di rete: ' + err.message); }
        }

        async function vediAnteprimaProforma(rinnovoId, codiceRinnovo) {
            try {
                const resp = await fetch(\`/api/contracts/\${rinnovoId}/preview-proforma-email\`, {
                    method: 'GET', credentials: 'include'
                });
                const result = await resp.json();
                if (!result.success) { alert('❌ Errore: ' + (result.error || 'Riprovare')); return; }
                const p = result.preview;

                // Crea modal anteprima
                var existingModal = document.getElementById('proforma-preview-modal');
                if (existingModal) existingModal.remove();

                var modal = document.createElement('div');
                modal.id = 'proforma-preview-modal';
                modal.style.cssText = 'position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.55);';
                modal.innerHTML =
                    '<div style="background:#fff;border-radius:12px;box-shadow:0 8px 40px rgba(0,0,0,0.25);max-width:780px;width:95vw;max-height:90vh;display:flex;flex-direction:column;overflow:hidden;">'
                  + '<div style="padding:16px 20px;border-bottom:1px solid #e5e7eb;display:flex;align-items:center;justify-content:space-between;">'
                  +   '<div>'
                  +     '<div style="font-weight:700;font-size:16px;">🔍 Anteprima Email Proforma</div>'
                  +     '<div style="font-size:12px;color:#6b7280;margin-top:2px;">'
                  +       '<strong>A:</strong> ' + p.to + '&nbsp;&nbsp;|&nbsp;&nbsp;'
                  +       '<strong>Oggetto:</strong> ' + p.subject
                  +     '</div>'
                  +     '<div style="font-size:12px;color:#374151;margin-top:4px;">'
                  +       '<strong>Importo:</strong> ' + p.importoTotale + '&nbsp;(' + p.ivaLabel + ')&nbsp;&nbsp;|&nbsp;&nbsp;'
                  +       '<strong>Proforma:</strong> ' + p.numeroProforma
                  +     '</div>'
                  +   '</div>'
                  +   '<button id="close-preview-modal" style="background:#f3f4f6;border:none;border-radius:6px;padding:6px 12px;cursor:pointer;font-size:18px;" title="Chiudi">✕</button>'
                  + '</div>'
                  + '<div style="flex:1;overflow-y:auto;padding:0;">'
                  +   '<iframe id="preview-iframe" style="width:100%;height:520px;border:none;" srcdoc="' + p.html.replace(/"/g, '&quot;') + '"></iframe>'
                  + '</div>'
                  + '<div style="padding:14px 20px;border-top:1px solid #e5e7eb;display:flex;gap:10px;justify-content:flex-end;">'
                  +   '<button id="preview-cancel-btn" style="padding:8px 18px;border-radius:6px;border:1px solid #d1d5db;background:#f9fafb;cursor:pointer;font-size:14px;">Annulla</button>'
                  +   '<button id="preview-send-btn" style="padding:8px 20px;border-radius:6px;border:none;background:#7c3aed;color:#fff;font-weight:600;cursor:pointer;font-size:14px;">📤 Invia ora</button>'
                  + '</div>'
                  + '</div>';

                document.body.appendChild(modal);

                document.getElementById('close-preview-modal').onclick = function() { modal.remove(); };
                document.getElementById('preview-cancel-btn').onclick  = function() { modal.remove(); };
                document.getElementById('preview-send-btn').onclick    = function() {
                    modal.remove();
                    inviaProformaRinnovo(rinnovoId, codiceRinnovo);
                };
                modal.addEventListener('click', function(ev) { if (ev.target === modal) modal.remove(); });
            } catch (err) { alert('❌ Errore di rete: ' + err.message); }
        }

        // ────────────────────────────────────────────────────────────────────────

        // ── Stili condivisi per icone rinnovo ──────────────────────────────────
        // Tutti i bottoni sono SEMPRE cliccabili — il colore indica solo lo stato:
        //   colore pieno  = azione disponibile / step corrente
        //   verde scuro   = già completato (ma ri-cliccabile)
        var _IC_BASE = 'width:28px;height:28px;display:inline-flex;align-items:center;justify-content:center;border-radius:6px;font-size:15px;border:none;text-decoration:none;box-sizing:border-box;';
        var _IC_DONE_BTN = _IC_BASE + 'background:#bbf7d0;color:#065f46;cursor:pointer;';  // verde chiaro, cliccabile

        function rinnovoMkBtn(emoji, titleTxt, action, done, colHex, extraData) {
            var st = done
                ? _IC_DONE_BTN
                : _IC_BASE + 'background:' + colHex + ';color:#fff;cursor:pointer;';
            return '<button class="rinnovo-btn" style="' + st + '" title="' + titleTxt + (done ? ' \u2714 (già fatto — ri-cliccabile)' : '') + '" data-action="' + action + '" ' + extraData + '>' + emoji + '</button>';
        }
        function rinnovoMkLink(emoji, titleTxt, href, done, colHex) {
            var st = done
                ? _IC_DONE_BTN
                : _IC_BASE + 'background:' + colHex + ';color:#fff;cursor:pointer;';
            return '<a href="' + href + '" target="_blank" style="' + st + '" title="' + titleTxt + (done ? ' \u2714' : '') + '">' + emoji + '</a>';
        }

        // ── Event delegation contratti — registrata UNA SOLA VOLTA su document ──
        document.addEventListener('click', function(e) {
            var btn = e.target.closest('.rinnovo-btn');
            if (!btn) return;
            var action  = btn.getAttribute('data-action');
            var leadId  = btn.getAttribute('data-lead-id') || '';
            var codice  = btn.getAttribute('data-codice')  || '';
            var cliente = btn.getAttribute('data-cliente') || '';
            var iva     = btn.getAttribute('data-iva') === 'true';
            var ivaEs   = btn.getAttribute('data-iva-esente') === 'true';
            var anno    = parseInt(btn.getAttribute('data-anno') || '2', 10);
            var id      = btn.getAttribute('data-id')      || '';
            var codiceR = btn.getAttribute('data-codicer') || '';
            var email   = btn.getAttribute('data-email')   || '';
            var idSafe    = btn.getAttribute('data-idsafe')    || '';
            var rinnovoId = btn.getAttribute('data-rinnovo-id') || '';

            if      (action === 'rinnovo-crea')               inviaRinnovo(leadId, codice, cliente, iva, anno, ivaEs);
            else if (action === 'rinnovo-invia-email')        inviaEmailRinnovo(id, codiceR, email);
            else if (action === 'rinnovo-segna-firmato')      segnaRinnovoFirmato(id, codiceR);
            else if (action === 'rinnovo-crea-proforma')      creaProformaRinnovo(id, codiceR);
            else if (action === 'rinnovo-anteprima-proforma') vediAnteprimaProforma(id, codiceR);
            else if (action === 'rinnovo-invia-proforma')     inviaProformaRinnovo(id, codiceR);
            else if (action === 'rinnovo-segna-completato')   segnaRinnovoCompletato(idSafe, codice);
            else if (action === 'rinnovo-vedi')               vediContrattoRinnovo(rinnovoId);
        });

        async function vediContrattoRinnovo(rinnovoId) {
            if (!rinnovoId) { alert('ID contratto rinnovo non trovato'); return; }
            try {
                await fetch('/api/contracts/' + rinnovoId + '/rigenera-html', { method: 'POST' });
            } catch(e) {
                console.warn('Rigenera HTML non critico:', e);
            }
            window.open('/firma-contratto.html?contractId=' + encodeURIComponent(rinnovoId), '_blank');
        }

        function renderContractsTable(contracts) {
            var tbody = document.getElementById('contractsTable');
            var countElement = document.getElementById('contractsCount');
            
            // Aggiorna contatore
            countElement.textContent = contracts.length;
            
            if (contracts.length === 0) {
                tbody.innerHTML = '<tr><td colspan="9" class="py-8 text-center text-gray-400">Nessun contratto trovato</td></tr>';
                return;
            }

            tbody.innerHTML = contracts.map(contract => {
                // Fix: usa normalizeServizio per mappare dispositivo corretto
                const servizioNormalized = normalizeServizio(contract.servizio || contract.tipo_servizio);
                const dispositivo = servizioNormalized === 'PREMIUM' ? 'SiDLY VITAL CARE' : 
                                   servizioNormalized ? 'SiDLY CARE PRO' : 'N/A';
                
                const date = new Date(contract.created_at).toLocaleDateString('it-IT');
                const isRinnovo = contract.is_rinnovo == 1 || contract.is_rinnovo === true;
                // Per la riga originale usa il flag completato dal figlio rinnovo (rinnovo_figlio_completato)
                const rinnovoCompletato = isRinnovo
                    ? (contract.rinnovo_completato == 1 || contract.rinnovo_completato === true)
                    : (contract.rinnovo_figlio_completato == 1 || contract.rinnovo_figlio_completato === true);
                // isSigned: stato firma del contratto corrente (sempre dal proprio status)
                const isSigned = contract.status === 'SIGNED';
                // rinnovoFiglioFirmato: usato nella logica di step per la riga originale (steps 4+)
                const rinnovoFiglioFirmato = contract.rinnovo_status === 'SIGNED';
                const ivaEsente = contract.iva_esente == 1 || contract.iva_esente === true;
                const ivaAg = !ivaEsente && (contract.iva_agevolata == 1 || contract.iva_agevolata === true);
                const tooltipIva = ivaEsente ? 'IVA 0% (Esente art. 10 n. 18)' : ivaAg ? 'IVA 4% (Legge 104)' : 'IVA 22%';
                const ivaAgSafe = ivaAg ? 'true' : 'false';
                const ivaEsenteSafe = ivaEsente ? 'true' : 'false';

                // Badge rinnovo — NO backtick, solo concatenazione
                var _annoR = contract.anno_rinnovo || 2;
                var rinnovo_badge = isRinnovo
                    ? '<span class="inline-flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-700 text-xs font-semibold rounded-full ml-1" title="Contratto di rinnovo anno ' + _annoR + '">🔄 R' + _annoR + '</span>'
                    : '';
                var completato_badge = rinnovoCompletato
                    ? '<span class="inline-flex items-center px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full ml-1" title="Rinnovo completato">✅</span>'
                    : '';

                // Row highlight
                const rowBg = rinnovoCompletato ? 'bg-emerald-50 hover:bg-emerald-100'
                            : isRinnovo ? 'bg-green-50 hover:bg-green-100'
                            : 'hover:bg-gray-50';

                // Data scadenza con evidenziazione
                let scadenzaHtml = '<span class="text-gray-400 text-xs">N/A</span>';
                if (contract.codice_contratto) {
                    console.log('📅 [RENDER] ' + contract.codice_contratto + ': data_scadenza = "' + contract.data_scadenza + '" (tipo: ' + typeof contract.data_scadenza + ')');
                }
                if (contract.data_scadenza) {
                    try {
                        const scadenza = new Date(contract.data_scadenza);
                        if (!isNaN(scadenza.getTime())) {
                            const today = new Date();
                            const diffTime = scadenza - today;
                            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                            let colorClass = 'text-gray-600';
                            let icon = '';
                            if (diffDays < 0) {
                                colorClass = 'text-red-600 font-bold';
                                icon = '<i class="fas fa-exclamation-triangle mr-1"></i>';
                            } else if (diffDays <= 30) {
                                colorClass = 'text-orange-600 font-semibold';
                                icon = '<i class="fas fa-clock mr-1"></i>';
                            } else if (diffDays <= 90) {
                                colorClass = 'text-yellow-600';
                                icon = '<i class="fas fa-calendar-check mr-1"></i>';
                            }
                            scadenzaHtml = '<span class="' + colorClass + ' text-xs">' + icon + scadenza.toLocaleDateString('it-IT') + '</span>';
                        } else {
                            console.warn('⚠️ [RENDER] Data scadenza invalida per ' + contract.codice_contratto + ': ' + contract.data_scadenza);
                        }
                    } catch (e) {
                        console.error('❌ [RENDER] Errore parsing data per ' + contract.codice_contratto + ':', e);
                    }
                }

                // Azioni colonna destra
                const clienteNome = (contract.cliente_nome || '') + ' ' + (contract.cliente_cognome || '');
                const idSafe = JSON.stringify(contract.id);
                const annoRinnovoSafe = (contract.anno_rinnovo || 1) + 1;

                // ─ Dati comuni per azioni rinnovo ────────────────────────────
                // Se esiste il contratto rinnovo figlio (rinnovo_contract_id), usa quello per il link firma
                var rinnovoFiglioId = contract.rinnovo_contract_id || '';
                const firmaUrlRinnovo  = '/firma-contratto.html?contractId=' + encodeURIComponent(rinnovoFiglioId || contract.id);
                // Per la riga ORIGINALE (is_rinnovo=false) i flag di stato vengono dal contratto FIGLIO
                // Per la riga RINNOVO  (is_rinnovo=true)  i flag vengono dalla riga stessa
                const emailSent       = isRinnovo
                    ? (contract.email_sent == 1 || contract.email_sent === true)
                    : (contract.rinnovo_email_sent == 1 || contract.rinnovo_email_sent === true);
                const proformaCreata  = isRinnovo
                    ? !!(contract.proforma_rinnovo_id)
                    : !!(contract.rinnovo_proforma_id);
                const proformaInviata = isRinnovo
                    ? (contract.proforma_rinnovo_sent == 1 || contract.proforma_rinnovo_sent === true)
                    : (contract.rinnovo_proforma_sent == 1 || contract.rinnovo_proforma_sent === true);
                const proformaPagata  = isRinnovo
                    ? (contract.proforma_rinnovo_paid == 1 || contract.proforma_rinnovo_paid === true)
                    : (contract.rinnovo_proforma_paid == 1 || contract.rinnovo_proforma_paid === true);

                // Calcolo step corrente (0=nessuno, 1..6)
                let step = 0;
                if      (!isRinnovo && isSigned)                                                           step = 1;
                else if (isRinnovo && !emailSent)                                                          step = 2;
                else if (isRinnovo && emailSent && !isSigned)                                              step = 3;
                else if (isRinnovo && isSigned && !proformaCreata)                                         step = 4;
                else if (isRinnovo && isSigned && proformaCreata && !proformaInviata)                      step = 5;
                else if (isRinnovo && isSigned && proformaInviata && !proformaPagata && !rinnovoCompletato) step = 6;

                var azioniHtml = '';
                if (step === 0 && !rinnovoCompletato) {
                    azioniHtml = '<span class="text-gray-300 text-xs">\u2014</span>';
                } else {
                    // ── Tutti i bottoni sono SEMPRE cliccabili ────────────────────────────
                    // done=true → verde chiaro (già fatto, ma ri-cliccabile)
                    // done=false → colore pieno

                    var proformaUrl = contract.proforma_rinnovo_id
                        ? '/api/proforma/' + encodeURIComponent(contract.proforma_rinnovo_id) + '/pay'
                        : '#';
                    var dataComp = contract.rinnovo_data_completamento
                        ? new Date(contract.rinnovo_data_completamento).toLocaleDateString('it-IT') : '';

                    // data-* attributes
                    var dLeadId  = 'data-lead-id="'  + (contract.leadId || '') + '"';
                    var dCodice  = 'data-codice="'   + (contract.codice_contratto || String(contract.id)).replace(/"/g, '&quot;') + '"';
                    var dCliente = 'data-cliente="'  + clienteNome.trim().replace(/"/g, '&quot;') + '"';
                    var dIva     = 'data-iva="'       + ivaAgSafe + '"';
                    var dIvaEs   = 'data-iva-esente="' + ivaEsenteSafe + '"';
                    var dAnno    = 'data-anno="'     + annoRinnovoSafe + '"';
                    var rinnovoActId = rinnovoFiglioId || contract.id;
                    var dId      = 'data-id="'       + rinnovoActId + '"';
                    var dEmail   = 'data-email="'    + (contract.email_cliente || contract.email || '').replace(/"/g, '&quot;') + '"';
                    var dCodiceR = 'data-codicer="'  + (contract.rinnovo_codice || contract.codice_contratto || '').replace(/"/g, '&quot;') + '"';
                    var dIdSafe  = 'data-idsafe="'   + rinnovoActId + '"';

                    // Stato done per ogni bottone (solo per colorazione — non blocca il click)
                    var d1 = isRinnovo || rinnovoCompletato;          // rinnovo già creato
                    var d2 = emailSent || rinnovoCompletato;          // email già inviata
                    var d3 = isSigned  || rinnovoCompletato;          // già firmato
                    var d4 = proformaCreata  || rinnovoCompletato;    // proforma già creata
                    var d5 = proformaInviata || rinnovoCompletato;    // proforma già inviata
                    var d6 = proformaPagata  || rinnovoCompletato;    // già pagata

                    // btn1: Crea rinnovo — visibile SOLO sulla riga originale (non su righe rinnovo)
                    // Se isRinnovo=true significa che questa riga è già un rinnovo: non si crea un rinnovo di un rinnovo
                    var btn1  = !isRinnovo
                        ? rinnovoMkBtn('\uD83D\uDD04', 'Crea contratto rinnovo', 'rinnovo-crea', d1, '#2563eb', dLeadId + ' ' + dCodice + ' ' + dCliente + ' ' + dIva + ' ' + dIvaEs + ' ' + dAnno)
                        : '';
                    var btn2  = rinnovoMkBtn('\uD83D\uDCE7', 'Invia email rinnovo',       'rinnovo-invia-email',    d2, '#f97316', dId + ' ' + dCodiceR + ' ' + dEmail);
                    var btn3  = rinnovoMkLink('\u270D\uFE0F', 'Apri link firma rinnovo',  firmaUrlRinnovo,          d3, '#4f46e5');
                    // btn3b: segna firmato manualmente — visibile solo se rinnovo esiste e non ancora firmato
                    var btn3b = (isRinnovo && !isSigned)
                        ? '<button class="rinnovo-btn" style="' + _IC_BASE + 'background:#6ee7b7;color:#065f46;cursor:pointer;" title="Segna firmato manualmente" data-action="rinnovo-segna-firmato" ' + dId + ' ' + dCodiceR + '>\u2705</button>'
                        : '';
                    var btn4  = rinnovoMkBtn('\uD83D\uDCCB', 'Crea proforma rinnovo',      'rinnovo-crea-proforma',  d4, '#7c3aed', dId + ' ' + dCodiceR);
                    // btn4b: anteprima proforma — visibile solo se proforma esiste e non ancora inviata
                    var btn4b = (proformaCreata && !proformaInviata)
                        ? '<button class="rinnovo-btn" style="' + _IC_BASE + 'background:#0891b2;color:#fff;cursor:pointer;" title="Anteprima email proforma" data-action="rinnovo-anteprima-proforma" ' + dId + ' ' + dCodiceR + '>\uD83D\uDD0D</button>'
                        : '';
                    var btn5  = rinnovoMkBtn('\uD83D\uDCE4', 'Invia proforma al cliente', 'rinnovo-invia-proforma', d5, '#7c3aed', dId + ' ' + dCodiceR);
                    var btn6  = rinnovoMkLink('\uD83D\uDCB0', 'Paga proforma online',     proformaUrl,             d6, '#16a34a');
                    // btn6b: segna completato — sempre visibile se rinnovo esiste, diventa badge se già completato
                    var btn6b = rinnovoCompletato
                        ? '<span style="color:#059669;font-size:11px;font-weight:600;margin-left:2px;" title="Completato ' + dataComp + '">\u2705</span>'
                        : '<button class="rinnovo-btn" style="' + _IC_BASE + 'background:#d1fae5;color:#065f46;cursor:pointer;" title="Segna rinnovo completato" data-action="rinnovo-segna-completato" ' + dIdSafe + ' ' + dCodice + '>\u2705</button>';

                    // 👁️ Vedi contratto — sempre visibile su righe rinnovo
                    // Rigenera silenziosamente l'HTML (dati aggiornati) poi apre la tab
                    var dSelfRinnovoId = 'data-rinnovo-id="' + contract.id + '"';
                    var btnVedi = isRinnovo
                        ? '<button class="rinnovo-btn" style="' + _IC_BASE + 'background:#0ea5e9;color:#fff;cursor:pointer;" title="Visualizza contratto rinnovo (rigenera e apre in nuova tab)" data-action="rinnovo-vedi" ' + dSelfRinnovoId + '>\uD83D\uDC41\uFE0F</button>'
                        : '';
                    azioniHtml = '<div style="display:inline-flex;align-items:center;gap:3px;white-space:nowrap;">'
                        + btnVedi + btn1 + btn2 + btn3 + btn3b + btn4 + btn4b + btn5 + btn6 + btn6b
                        + '</div>';
                }

                // NO backtick — pura concatenazione per evitare il SyntaxError nel browser
                return '<tr class="border-b border-gray-100 ' + rowBg + '">'
                    + '<td class="py-3 text-xs">'
                    +   '<code class="bg-gray-100 px-2 py-1 rounded">' + (contract.codice_contratto || contract.id) + '</code>'
                    +   rinnovo_badge + completato_badge
                    +   (isRinnovo && contract.rinnovo_di ? '<div class="text-xs text-gray-400 mt-1">\u21b3 ' + contract.rinnovo_di + '</div>' : '')
                    + '</td>'
                    + '<td class="py-3 text-sm font-medium">' + escapeHtml(contract.cliente_nome) + ' ' + escapeHtml(contract.cliente_cognome) + '</td>'
                    + '<td class="py-3"><span class="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded font-medium">' + (contract.servizio || contract.tipo_servizio || 'N/A') + '</span></td>'
                    + '<td class="py-3"><span class="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded font-medium">' + (contract.piano || 'N/A') + '</span></td>'
                    + '<td class="py-3 text-sm text-gray-600">' + dispositivo + '</td>'
                    + '<td class="py-3 text-sm font-bold ' + (isRinnovo ? 'text-green-700' : 'text-green-600') + '">'
                    +   '\u20ac' + parseFloat(contract.prezzo_totale || 0).toFixed(2)
                    +   (isRinnovo ? '<div class="text-xs font-normal text-green-600">rinnovo</div>' : '')
                    + '</td>'
                    + '<td class="py-3"><span class="px-2 py-1 bg-green-100 text-green-700 text-xs rounded font-medium">' + (contract.status || 'SENT') + '</span></td>'
                    + '<td class="py-3 text-xs text-gray-500">' + date + '</td>'
                    + '<td class="py-3" title="Scadenza contratto">' + scadenzaHtml + '</td>'
                    + '<td class="py-3 text-center">' + azioniHtml + '</td>'
                    + '</tr>';
            }).join('');
        }

        function getDispositivoForService(servizio) {
            const dispositivi = {
                'FAMILY': 'SiDLY CARE PRO',
                'PRO': 'SiDLY CARE PRO',
                'PREMIUM': 'SiDLY VITAL CARE'
            };
            return dispositivi[servizio] || 'N/A';
        }
    </script>
</body>
</html>
`
export const workflow_manager = `<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Workflow Manager - TeleMedCare V12.0</title>
  <link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon-180.png">
  <link rel="manifest" href="/manifest.json">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-title" content="eCura">
  <meta name="theme-color" content="#1d6ab9">
    <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        * { font-family: 'Inter', sans-serif; }
        .gradient-bg { background: linear-gradient(135deg, #dc2626 0%, #ef4444 100%); }
        .card-hover { transition: all 0.3s ease; }
        .card-hover:hover { transform: translateY(-2px); box-shadow: 0 10px 25px rgba(0,0,0,0.1); }
        .step-active { border-color: #10b981; background: #d1fae5; }
        .step-pending { border-color: #fbbf24; background: #fef3c7; }
        .step-completed { border-color: #3b82f6; background: #dbeafe; }
        .modal { display: none; }
        .modal.active { display: flex; }
    </style>
</head>
<body class="bg-gray-50">
    <!-- Header -->
    <header class="gradient-bg text-white shadow-lg">
        <div class="container mx-auto px-6 py-4">
            <div class="flex items-center justify-between">
                <div class="flex items-center space-x-4">
                    <i class="fas fa-diagram-project text-3xl"></i>
                    <div>
                        <h1 class="text-2xl font-bold">Workflow Manager</h1>
                        <p class="text-red-100">Gestione completa ciclo Lead → Attivazione</p>
                    </div>
                </div>
                <div class="flex space-x-4">
                    <a href="/" class="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg transition-all">
                        <i class="fas fa-home mr-2"></i>Home
                    </a>
                    <button onclick="refreshWorkflows()" class="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg transition-all">
                        <i class="fas fa-sync-alt mr-2"></i>Aggiorna
                    </button>
                </div>
            </div>
        </div>
    </header>

    <div class="container mx-auto px-2 sm:px-3 lg:px-4 xl:px-6 py-8" style="max-width: 98%;">
        <!-- Workflow Steps Overview -->
        <div class="bg-white rounded-xl shadow-sm p-6 mb-8">
            <h3 class="text-lg font-bold text-gray-800 mb-6 flex items-center">
                <i class="fas fa-sitemap text-red-500 mr-2"></i>
                Stati Workflow TeleMedCare
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-6 gap-4">
                <div onclick="openArchive('leads')" class="border-2 border-blue-200 bg-blue-50 p-4 rounded-lg text-center cursor-pointer hover:shadow-lg transition-all">
                    <i class="fas fa-user-plus text-3xl text-blue-600 mb-2"></i>
                    <h4 class="font-bold text-sm text-gray-800">1. Lead</h4>
                    <p class="text-xs text-gray-600 mt-1">Acquisizione contatto</p>
                </div>
                <div onclick="openArchive('contratti')" class="border-2 border-green-200 bg-green-50 p-4 rounded-lg text-center cursor-pointer hover:shadow-lg transition-all">
                    <i class="fas fa-file-contract text-3xl text-green-600 mb-2"></i>
                    <h4 class="font-bold text-sm text-gray-800">2. Contratto</h4>
                    <p class="text-xs text-gray-600 mt-1">Generazione PDF</p>
                </div>
                <div onclick="openArchive('firme')" class="border-2 border-purple-200 bg-purple-50 p-4 rounded-lg text-center cursor-pointer hover:shadow-lg transition-all">
                    <i class="fas fa-signature text-3xl text-purple-600 mb-2"></i>
                    <h4 class="font-bold text-sm text-gray-800">3. Firma</h4>
                    <p class="text-xs text-gray-600 mt-1">Firma elettronica</p>
                </div>
                <div onclick="openArchive('proforma')" class="border-2 border-yellow-200 bg-yellow-50 p-4 rounded-lg text-center cursor-pointer hover:shadow-lg transition-all">
                    <i class="fas fa-file-invoice text-3xl text-yellow-600 mb-2"></i>
                    <h4 class="font-bold text-sm text-gray-800">4. Proforma</h4>
                    <p class="text-xs text-gray-600 mt-1">Generazione fattura</p>
                </div>
                <div onclick="openArchive('pagamenti')" class="border-2 border-orange-200 bg-orange-50 p-4 rounded-lg text-center cursor-pointer hover:shadow-lg transition-all">
                    <i class="fas fa-credit-card text-3xl text-orange-600 mb-2"></i>
                    <h4 class="font-bold text-sm text-gray-800">5. Pagamento</h4>
                    <p class="text-xs text-gray-600 mt-1">Conferma bonifico</p>
                </div>
                <div onclick="openArchive('attivi')" class="border-2 border-indigo-200 bg-indigo-50 p-4 rounded-lg text-center cursor-pointer hover:shadow-lg transition-all">
                    <i class="fas fa-check-circle text-3xl text-indigo-600 mb-2"></i>
                    <h4 class="font-bold text-sm text-gray-800">6. Attivazione</h4>
                    <p class="text-xs text-gray-600 mt-1">Servizio attivo</p>
                </div>
            </div>
        </div>

        <!-- Lead in Progress -->
        <div class="bg-white rounded-xl shadow-sm p-6 mb-8">
            <div class="flex items-center justify-between mb-6">
                <h3 class="text-lg font-bold text-gray-800 flex items-center">
                    <i class="fas fa-tasks text-orange-500 mr-2"></i>
                    Lead in Lavorazione
                </h3>
                <div class="flex space-x-2">
                    <select id="filterStatus" class="border border-gray-300 rounded-lg px-3 py-2 text-sm" onchange="applyFilters()">
                        <option value="">Tutti gli stati</option>
                        <option value="NEW">Nuovo</option>
                        <option value="CONTRACT_SENT">Contratto Inviato</option>
                        <option value="CONTRACT_SIGNED">Contratto Firmato</option>
                        <option value="PROFORMA_SENT">Proforma Inviata</option>
                        <option value="PAID">Pagato</option>
                        <option value="ACTIVE">Attivo</option>
                        <option value="RIMBORSATO">Rimborsato</option>
                    </select>
                </div>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full">
                    <thead>
                        <tr class="border-b-2 border-gray-200 text-left">
                            <th class="pb-3 text-sm font-semibold text-gray-600">Lead ID</th>
                            <th class="pb-3 text-sm font-semibold text-gray-600">Cliente</th>
                            <th class="pb-3 text-sm font-semibold text-gray-600">Email</th>
                            <th class="pb-3 text-sm font-semibold text-gray-600">Telefono</th>
                            <th class="pb-3 text-sm font-semibold text-gray-600">Servizio</th>
                            <th class="pb-3 text-sm font-semibold text-gray-600">Stato</th>
                            <th class="pb-3 text-sm font-semibold text-gray-600">Step Corrente</th>
                            <th class="pb-3 text-sm font-semibold text-gray-600">Data</th>
                            <th class="pb-3 text-sm font-semibold text-gray-600">Azioni</th>
                        </tr>
                    </thead>
                    <tbody id="workflowTable">
                        <tr>
                            <td colspan="9" class="py-8 text-center text-gray-400">
                                <i class="fas fa-spinner fa-spin text-3xl mb-2"></i>
                                <p>Caricamento workflow...</p>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- Manual Actions -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- Firma Manuale -->
            <div class="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl shadow-md p-6 border-2 border-purple-200">
                <h4 class="text-lg font-bold text-purple-800 mb-4 flex items-center">
                    <i class="fas fa-signature text-2xl mr-3"></i>
                    Firma Manuale Contratto
                </h4>
                <p class="text-sm text-gray-700 mb-4">
                    Usa questa funzione quando il contratto viene firmato manualmente (cartaceo) e vuoi registrarlo nel sistema.
                </p>
                <button onclick="openSignModal()" class="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg transition-colors">
                    <i class="fas fa-pen mr-2"></i>Registra Firma Manuale
                </button>
            </div>

            <!-- Pagamento Manuale -->
            <div class="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl shadow-md p-6 border-2 border-orange-200">
                <h4 class="text-lg font-bold text-orange-800 mb-4 flex items-center">
                    <i class="fas fa-money-check text-2xl mr-3"></i>
                    Pagamento Manuale Bonifico
                </h4>
                <p class="text-sm text-gray-700 mb-4">
                    Registra un pagamento ricevuto tramite bonifico bancario per procedere con l'attivazione del servizio.
                </p>
                <button onclick="openPaymentModal()" class="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 rounded-lg transition-colors">
                    <i class="fas fa-university mr-2"></i>Registra Pagamento Bonifico
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Firma Manuale -->
    <div id="signModal" class="modal fixed inset-0 bg-black bg-opacity-50 items-center justify-center z-50">
        <div class="bg-white rounded-xl shadow-2xl max-w-md w-full mx-4">
            <div class="bg-purple-600 text-white p-6 rounded-t-xl">
                <h3 class="text-xl font-bold flex items-center">
                    <i class="fas fa-signature mr-3"></i>
                    Registra Firma Manuale
                </h3>
            </div>
            <form id="signForm" class="p-6">
                <div class="space-y-4">
                    <div>
                        <label class="block text-sm font-semibold text-gray-700 mb-2">Lead/Contratto ID *</label>
                        <input type="text" id="signContractId" required
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
                            placeholder="LEAD_xxx o CTR_xxx">
                    </div>
                    <div>
                        <label class="block text-sm font-semibold text-gray-700 mb-2">Firma Digitale</label>
                        <input type="text" id="signDigital"
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
                            placeholder="Nome Cognome (manuale)">
                    </div>
                    <div>
                        <label class="block text-sm font-semibold text-gray-700 mb-2">Note</label>
                        <textarea id="signNotes" rows="3"
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
                            placeholder="Es: Contratto firmato in sede il gg/mm/aaaa"></textarea>
                    </div>
                </div>
                <div class="mt-6 flex space-x-3">
                    <button type="button" onclick="closeSignModal()" class="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-3 rounded-lg transition-colors">
                        Annulla
                    </button>
                    <button type="submit" class="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg transition-colors">
                        <i class="fas fa-check mr-2"></i>Conferma
                    </button>
                </div>
            </form>
        </div>
    </div>

    <!-- Modal Pagamento Manuale -->
    <div id="paymentModal" class="modal fixed inset-0 bg-black bg-opacity-50 items-center justify-center z-50">
        <div class="bg-white rounded-xl shadow-2xl max-w-md w-full mx-4">
            <div class="bg-orange-600 text-white p-6 rounded-t-xl">
                <h3 class="text-xl font-bold flex items-center">
                    <i class="fas fa-money-check mr-3"></i>
                    Registra Pagamento Bonifico
                </h3>
            </div>
            <form id="paymentForm" class="p-6">
                <div class="space-y-4">
                    <div>
                        <label class="block text-sm font-semibold text-gray-700 mb-2">Proforma ID *</label>
                        <input type="text" id="paymentProformaId" required
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none"
                            placeholder="PRF_xxx">
                    </div>
                    <div>
                        <label class="block text-sm font-semibold text-gray-700 mb-2">Importo (€) *</label>
                        <input type="number" id="paymentAmount" required step="0.01"
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none"
                            placeholder="480.00">
                    </div>
                    <div>
                        <label class="block text-sm font-semibold text-gray-700 mb-2">Transaction ID / CRO</label>
                        <input type="text" id="paymentTransactionId"
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none"
                            placeholder="TRN123456 o CRO">
                    </div>
                    <div>
                        <label class="block text-sm font-semibold text-gray-700 mb-2">Note</label>
                        <textarea id="paymentNotes" rows="3"
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none"
                            placeholder="Es: Bonifico ricevuto il gg/mm/aaaa"></textarea>
                    </div>
                </div>
                <div class="mt-6 flex space-x-3">
                    <button type="button" onclick="closePaymentModal()" class="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-3 rounded-lg transition-colors">
                        Annulla
                    </button>
                    <button type="submit" class="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 rounded-lg transition-colors">
                        <i class="fas fa-check mr-2"></i>Conferma
                    </button>
                </div>
            </form>
        </div>
    </div>

    <script>
        let allLeads = [];
        let isLoading = false; // Previene chiamate multiple simultanee

        // ─── Fetch interceptor globale: invia sempre session cookie alle API ──
        (function patchFetchCredentials() {
            const _origFetch = window.fetch.bind(window);
            window.fetch = function(input, init) {
                const url = (typeof input === 'string') ? input
                          : (input instanceof Request) ? input.url
                          : String(input);
                if (url.startsWith('/api/') || url.startsWith(location.origin + '/api/')) {
                    init = Object.assign({}, init);
                    if (!init.credentials) init.credentials = 'include';
                }
                return _origFetch(input, init);
            };
        })();
        
        // Helper: escape HTML
        function escapeHtml(text) {
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        }
        
        // Helper: escape quotes for strings in JS
        function escapeQuotes(str) {
            return String(str || '').replace(/"/g, '\\"').replace(/'/g, "\\'");
        }

        window.loadWorkflows = async function() {
            // Previeni chiamate multiple simultanee
            if (isLoading) {
                console.log('Caricamento già in corso, skip...');
                return;
            }
            
            isLoading = true;
            
            try {
                const response = await fetch('/api/leads?limit=100');
                const data = await response.json();
                allLeads = data.leads || [];
                renderWorkflowTable(allLeads);
            } catch (error) {
                console.error('Errore caricamento workflow:', error);
                document.getElementById('workflowTable').innerHTML = \`
                    <tr>
                        <td colspan="8" class="py-8 text-center text-red-500">
                            <i class="fas fa-exclamation-triangle text-3xl mb-2"></i>
                            <p>Errore nel caricamento dei workflow</p>
                        </td>
                    </tr>
                \`;
            } finally {
                isLoading = false;
            }
        }

        function renderWorkflowTable(leads) {
            const tbody = document.getElementById('workflowTable');
            
            if (leads.length === 0) {
                tbody.innerHTML = \`
                    <tr>
                        <td colspan="8" class="py-8 text-center text-gray-400">Nessun workflow in corso</td>
                    </tr>
                \`;
                return;
            }

            tbody.innerHTML = leads.map(lead => {
                const status = getWorkflowStatus(lead);
                const step = getWorkflowStep(lead);
                const date = new Date(lead.created_at).toLocaleString('it-IT');
                
                // Mostra servizio così com'è dal DB
                const servizio = lead.servizio || lead.tipoServizio || 'eCura PRO';
                
                return \`
                    <tr class="border-b border-gray-100 hover:bg-gray-50">
                        <td class="py-3 text-xs">
                            <code class="bg-gray-100 px-2 py-1 rounded">\${(lead.id || '').substring(0, 25)}</code>
                        </td>
                        <td class="py-3 text-sm">
                            <div class="font-medium">\${escapeHtml(lead.nomeRichiedente)} \${escapeHtml(lead.cognomeRichiedente)}</div>
                        </td>
                        <td class="py-3 text-sm">
                            <div class="text-xs text-gray-600">
                                <i class="fas fa-envelope text-gray-400 mr-1"></i>\${lead.email || lead.email || '-'}
                            </div>
                        </td>
                        <td class="py-3 text-sm">
                            <div class="flex items-center text-gray-700">
                                <i class="fas fa-phone text-xs mr-1 text-gray-400"></i>
                                <span class="text-xs">\${lead.telefono || '-'}</span>
                            </div>
                        </td>
                        <td class="py-3 text-sm">
                            <span class="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded font-medium">
                                \${servizio}
                            </span>
                        </td>
                        <td class="py-3">
                            <span class="px-2 py-1 \${status.class} text-xs rounded font-medium">
                                \${status.text}
                            </span>
                        </td>
                        <td class="py-3 text-sm">
                            <div class="flex items-center">
                                <i class="\${step.icon} \${step.color} mr-2"></i>
                                <span class="text-xs">\${step.text}</span>
                            </div>
                        </td>
                        <td class="py-3 text-xs text-gray-500">\${date}</td>
                        <td class="py-3">
                            <div class="flex space-x-1">
                                <button onclick="quickAction('\${escapeHtml(lead.id)}', 'view')" 
                                    class="px-2 py-1 bg-blue-500 hover:bg-blue-600 text-white text-xs rounded" 
                                    title="Visualizza Dettagli">
                                    <i class="fas fa-eye"></i>
                                </button>
                                <button onclick="quickAction('\${escapeHtml(lead.id)}', 'payment')" 
                                    class="px-2 py-1 bg-orange-500 hover:bg-orange-600 text-white text-xs rounded" 
                                    title="Registra Pagamento">
                                    <i class="fas fa-euro-sign"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                \`;
            }).join('');
        }

        function getWorkflowStatus(lead) {
            // Determina stato workflow con tutti gli stati
            const status = lead.status?.toUpperCase();
            
            if (status === 'REFUNDED') {
                return { class: 'bg-red-100 text-red-700', text: 'RIMBORSATO' };
            } else if (status === 'CONVERTED') {
                return { class: 'bg-green-100 text-green-700', text: 'CONVERTITO' };
            } else if (status === 'CONTRACT_SIGNED') {
                return { class: 'bg-green-100 text-green-700', text: 'CONTRATTO FIRMATO' };
            } else if (status === 'CONTRACT_SENT') {
                return { class: 'bg-blue-100 text-blue-700', text: 'CONTRATTO INVIATO' };
            } else if (status === 'ACTIVE') {
                return { class: 'bg-green-100 text-green-700', text: 'ATTIVO' };
            } else if (lead.contratto_inviato) {
                return { class: 'bg-blue-100 text-blue-700', text: 'CONTRATTO INVIATO' };
            } else if (status === 'NEW' || status === 'NUOVO') {
                return { class: 'bg-yellow-100 text-yellow-700', text: 'NUOVO' };
            } else {
                return { class: 'bg-gray-100 text-gray-700', text: status || 'NUOVO' };
            }
        }

        function getWorkflowStep(lead) {
            // Determina step corrente
            if (lead.status === 'ACTIVE') {
                return { icon: 'fas fa-check-circle', color: 'text-green-600', text: '6. Attivato' };
            } else if (lead.payment_confirmed) {
                return { icon: 'fas fa-credit-card', color: 'text-orange-600', text: '5. Pagamento OK' };
            } else if (lead.proforma_sent) {
                return { icon: 'fas fa-file-invoice', color: 'text-yellow-600', text: '4. Proforma Inviata' };
            } else if (lead.contract_signed) {
                return { icon: 'fas fa-signature', color: 'text-purple-600', text: '3. Contratto Firmato' };
            } else if (lead.contratto_inviato) {
                return { icon: 'fas fa-file-contract', color: 'text-blue-600', text: '2. Contratto Inviato' };
            } else {
                return { icon: 'fas fa-user-plus', color: 'text-gray-600', text: '1. Lead Nuovo' };
            }
        }

        function applyFilters() {
            const statusFilter = document.getElementById('filterStatus').value;
            const filtered = allLeads.filter(lead => {
                if (!statusFilter) return true;
                return getWorkflowStatus(lead).text === statusFilter;
            });
            renderWorkflowTable(filtered);
        }

        function refreshWorkflows() {
            window.loadWorkflows();
        }

        function viewWorkflowDetails(leadId) {
            alert('Dettagli workflow per Lead: ' + leadId + "\\n\\nFunzionalità in sviluppo...");
        }

        // Open Archive - Click sui box workflow per aprire archivi completi
        async function openArchive(type) {
            try {
                let url = '';
                let title = '';
                
                switch(type) {
                    case 'leads':
                        url = '/api/leads?limit=1000';
                        title = '📋 ARCHIVIO COMPLETO LEADS';
                        break;
                    case 'contratti':
                        url = '/api/contratti?limit=1000';
                        title = '📄 ARCHIVIO COMPLETO CONTRATTI';
                        break;
                    case 'firme':
                        url = '/api/signatures?limit=1000';
                        title = '✍️ ARCHIVIO FIRME ELETTRONICHE';
                        break;
                    case 'proforma':
                        url = '/api/proforma?limit=1000';
                        title = '📋 ARCHIVIO PROFORMA/FATTURE';
                        break;
                    case 'pagamenti':
                        url = '/api/payments?limit=1000';
                        title = '💰 ARCHIVIO PAGAMENTI';
                        break;
                    case 'attivi':
                        url = '/api/leads?status=ACTIVE&limit=1000';
                        title = '✅ SERVIZI ATTIVI';
                        break;
                    default:
                        alert('⚠️ Archivio non riconosciuto');
                        return;
                }
                
                const response = await fetch(url);
                const data = await response.json();
                
                // Estrai l'array corretto in base al tipo
                let items = [];
                if (type === 'leads') items = data.leads || [];
                else if (type === 'contratti') items = data.contratti || [];
                else if (type === 'firme') items = data.signatures || [];
                else if (type === 'proforma') items = data.proforma || [];
                else if (type === 'pagamenti') items = data.payments || [];
                else if (type === 'attivi') items = data.leads || [];
                
                // Crea messaggio riepilogo
                let message = \`\${title}\\n\\nTotale: \${items.length} record\\n\\n\`;
                
                if (items.length === 0) {
                    message += 'Nessun record trovato.';
                } else if (items.length <= 10) {
                    // Mostra tutti i record se <= 10
                    items.forEach((item, idx) => {
                        if (type === 'leads') {
                            message += \`\${idx+1}. \${escapeHtml(item.nomeRichiedente)} \${escapeHtml(item.cognomeRichiedente)} - \${item.email || 'N/A'}\\n\`;
                        } else if (type === 'contratti') {
                            message += \`\${idx+1}. \${item.codice_contratto || item.id} - \${escapeHtml(item.cliente_nome)} \${escapeHtml(item.cliente_cognome)}\\n\`;
                        } else if (type === 'firme') {
                            message += \`\${idx+1}. Firma \${item.id} - Contratto: \${item.contract_id}\\n\`;
                        } else if (type === 'proforma') {
                            message += \`\${idx+1}. Proforma \${item.numero || item.id} - €\${item.importo || '0'}\\n\`;
                        } else if (type === 'pagamenti') {
                            message += \`\${idx+1}. Pagamento \${item.id} - €\${item.importo || '0'} - \${item.metodo_pagamento || 'N/A'}\\n\`;
                        } else {
                            message += \`\${idx+1}. \${escapeHtml(item.nomeRichiedente)} \${escapeHtml(item.cognomeRichiedente)} - ATTIVO\\n\`;
                        }
                    });
                } else {
                    // Mostra solo primi 10 + conteggio
                    message += "Primi 10 record:\\n\\n";
                    items.slice(0, 10).forEach((item, idx) => {
                        if (type === 'leads' || type === 'attivi') {
                            const status = item.status || 'NUOVO';
                            const statusText = status === 'ACTIVE' ? '✅ ATTIVO' : 
                                             status === 'CONVERTED' ? '✓ CONVERTITO' :
                                             status === 'CONTRACT_SIGNED' ? '✍️ FIRMATO' : '🆕 NUOVO';
                            message += \`\${idx+1}. \${escapeHtml(item.nomeRichiedente)} \${escapeHtml(item.cognomeRichiedente)} - \${statusText}\\n\`;
                        } else if (type === 'contratti') {
                            message += \`\${idx+1}. \${escapeHtml(item.cliente_nome)} \${escapeHtml(item.cliente_cognome)}\\n\`;
                        } else {
                            message += \`\${idx+1}. ID: \${item.id}\\n\`;
                        }
                    });
                    message += \`\\n... e altri \${items.length - 10} record.\\n\`;
                    message += \`\\n💡 Per visualizzare tutti i dati, vai alla dashboard specifica o usa l'API.\`;
                }
                
                alert(message);
                
            } catch (error) {
                console.error('Errore apertura archivio:', error);
                alert("❌ Errore nel caricamento archivio.\\n\\n" + error.message);
            }
        }
        window.openArchive = openArchive;  // Esponi globalmente

        // Quick Actions per ogni riga della tabella
        function quickAction(leadId, action) {
            const lead = allLeads.find(l => l.id === leadId);
            if (!lead) {
                alert('❌ Lead non trovato');
                return;
            }
            
            switch(action) {
                case 'view':
                    // Mostra dettagli completi del lead
                    const piano = lead.piano || ((lead.note && lead.note.includes('Piano: AVANZATO')) ? 'AVANZATO' : 'BASE');
                    const prezzo = lead.prezzo_anno ? String(lead.prezzo_anno) : '0';
                    
                    // Mostra servizio cosi come dal DB
                    const servizio = lead.servizio || lead.tipoServizio || 'eCura PRO';
                    
                    alert('👤 LEAD: ' + (lead.nomeRichiedente || '') + ' ' + (lead.cognomeRichiedente || '') + "\\n\\n" +
                    '📧 Email: ' + (lead.email || 'N/A') + "\\n" +
                    '📞 Telefono: ' + (lead.telefono || 'N/A') + "\\n" +
                    '🏥 Servizio: ' + servizio + "\\n" +
                    '📋 Piano: ' + piano + ' (' + prezzo + '/anno)' + "\\n" +
                    '📅 Creato: ' + new Date(lead.created_at).toLocaleDateString('it-IT') + "\\n" +
                    '📍 Stato: ' + getWorkflowStatus(lead).text + "\\n" +
                    '🔄 Step: ' + getWorkflowStep(lead).text + "\\n\\n" +
                    '📝 Note: ' + (lead.note || 'Nessuna nota'));
                    break;
                    
                case 'contract':
                    // Pre-compila modale firma contratto
                    const nomeCompleto = escapeQuotes((lead.nomeRichiedente || '') + ' ' + (lead.cognomeRichiedente || ''));
                    const emailSafe = escapeQuotes(lead.email || '');
                    if (confirm(\`📝 Vuoi registrare la firma del contratto per:\\n\\n👤 \${nomeCompleto}\\n📧 \${emailSafe}\\n\\n✅ Procedi?\`)) {
                        document.getElementById('signContractId').value = lead.id;
                        document.getElementById('signDigital').value = nomeCompleto;
                        openSignModal();
                    }
                    break;
                    
                case 'payment':
                    // Pre-compila modale pagamento
                    const nomeCompletoPayment = escapeQuotes((lead.nomeRichiedente || '') + ' ' + (lead.cognomeRichiedente || ''));
                    const emailSafePayment = escapeQuotes(lead.email || '');
                    if (confirm(\`💰 Vuoi registrare il pagamento per:\\n\\n👤 \${nomeCompletoPayment}\\n📧 \${emailSafePayment}\\n\\n✅ Procedi?\`)) {
                        // Cerca proforma associata al lead
                        fetch('/api/proforma?lead_id=' + lead.id)
                            .then(res => res.json())
                            .then(data => {
                                if (data.proforma && data.proforma.length > 0) {
                                    const proforma = data.proforma[0];
                                    document.getElementById('paymentProformaId').value = proforma.id;
                                    document.getElementById('paymentAmount').value = proforma.importo;
                                    openPaymentModal();
                                } else {
                                    alert("⚠️ Nessuna proforma trovata per questo lead.\\n\\nCrea prima una proforma tramite la dashboard contratti.");
                                }
                            })
                            .catch(err => {
                                console.error('Errore caricamento proforma:', err);
                                alert("❌ Errore nel caricamento della proforma.\\n\\nInserisci manualmente i dati.");
                                openPaymentModal();
                            });
                    }
                    break;
                    
                default:
                    alert('⚠️ Azione non riconosciuta');
            }
        }

        // Modal functions
        function openSignModal() {
            document.getElementById('signModal').classList.add('active');
        }

        function closeSignModal() {
            document.getElementById('signModal').classList.remove('active');
            document.getElementById('signForm').reset();
        }

        function openPaymentModal() {
            document.getElementById('paymentModal').classList.add('active');
        }

        function closePaymentModal() {
            document.getElementById('paymentModal').classList.remove('active');
            document.getElementById('paymentForm').reset();
        }

        // Form submissions (usa once: true per evitare listener multipli)
        const signForm = document.getElementById('signForm');
        if (signForm && !signForm.dataset.listenerAdded) {
            signForm.dataset.listenerAdded = 'true';
            signForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                
                const contractId = document.getElementById('signContractId').value;
                const firmaDigitale = document.getElementById('signDigital').value || 'Firma Manuale';
                const notes = document.getElementById('signNotes').value;
                
                try {
                    const response = await fetch('/api/contracts/sign', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            contractId,
                            firmaDigitale: firmaDigitale + (notes ? \` - \${notes}\` : ''),
                            ipAddress: 'MANUAL_SIGNATURE',
                            userAgent: 'Workflow Manager Dashboard'
                        })
                    });
                    
                    const result = await response.json();
                    
                    if (result.success) {
                        alert("✅ Firma registrata con successo!\\n\\nProforma generata e inviata.");
                        closeSignModal();
                        refreshWorkflows();
                    } else {
                        alert('❌ Errore: ' + result.error);
                    }
                } catch (error) {
                    alert('❌ Errore di comunicazione: ' + error.message);
                }
            });
        }

        const paymentForm = document.getElementById('paymentForm');
        if (paymentForm && !paymentForm.dataset.listenerAdded) {
            paymentForm.dataset.listenerAdded = 'true';
            paymentForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const proformaId = document.getElementById('paymentProformaId').value;
            const importo = parseFloat(document.getElementById('paymentAmount').value);
            const transactionId = document.getElementById('paymentTransactionId').value || 'MANUAL_PAYMENT';
            const notes = document.getElementById('paymentNotes').value;
            
            try {
                const response = await fetch('/api/payments', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        proformaId,
                        importo,
                        metodoPagamento: 'bonifico_bancario',
                        transactionId: transactionId + (notes ? \` - \${notes}\` : ''),
                        manual: true
                    })
                });
                
                const result = await response.json();
                
                if (result.success) {
                    alert("✅ Pagamento registrato con successo!\\n\\nProcedura di attivazione avviata.");
                    closePaymentModal();
                    refreshWorkflows();
                } else {
                    alert('❌ Errore: ' + result.error);
                }
            } catch (error) {
                alert('❌ Errore di comunicazione: ' + error.message);
            }
        });
        }

        // ============================================
        // SETTINGS: SWITCH ON/OFF - LOAD SETTINGS
        // ============================================
        
        window.loadSettings = async function() {
            try {
                console.log('📥 [SETTINGS] Caricamento settings dal database...');
                const response = await fetch('/api/settings');
                const data = await response.json();
                
                console.log('📥 [SETTINGS] Response:', data);
                
                if (data.success && data.settings) {
                    const settings = data.settings;
                    
                    // Update select states - tutti e 4 i settings
                    if (settings.hubspot_auto_import_enabled) {
                        const value = settings.hubspot_auto_import_enabled.value;
                        console.log('✅ [SETTINGS] HubSpot:', value);
                        document.getElementById('selectHubspotAuto').value = value;
                    }
                    if (settings.lead_email_notifications_enabled) {
                        const value = settings.lead_email_notifications_enabled.value;
                        console.log('✅ [SETTINGS] Lead Emails:', value);
                        document.getElementById('selectLeadEmails').value = value;
                    }
                    if (settings.admin_email_notifications_enabled) {
                        const value = settings.admin_email_notifications_enabled.value;
                        console.log('✅ [SETTINGS] Admin Emails:', value);
                        document.getElementById('selectAdminEmails').value = value;
                    }
                    if (settings.reminder_completion_enabled) {
                        const value = settings.reminder_completion_enabled.value;
                        console.log('✅ [SETTINGS] Reminder:', value);
                        document.getElementById('selectReminderCompletion').value = value;
                    }
                    
                    console.log('✅ [SETTINGS] Tutti e 4 gli switch caricati correttamente');
                } else {
                    console.error('❌ [SETTINGS] Risposta API non valida:', data);
                }
            } catch (error) {
                console.error('❌ [SETTINGS] Errore caricamento settings:', error);
            }
        }
        
        // Nota: window.updateSetting è già definita inline dopo gli switch HTML

        // Load workflows on page load (chiamata dopo tutte le definizioni)
        window.addEventListener('DOMContentLoaded', () => {
            console.log('🚀 [DASHBOARD] DOM Loaded - Inizializzazione...');
            window.loadWorkflows();
            window.loadSettings(); // Carica gli switch dal DB
            console.log('✅ [DASHBOARD] Inizializzazione completata');
        });
    </script>
</body>
</html>
`


export const admin_setup = `<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Admin Setup - TeleMedCare V12</title>
  <link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon-180.png">
  <link rel="manifest" href="/manifest.json">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-title" content="eCura">
  <meta name="theme-color" content="#1d6ab9">
  <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css">
  <style>
    .gradient-bg { background: linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%); }
    .card-hover { transition: all 0.2s ease; }
    .card-hover:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.12); }
    #response-box { white-space: pre-wrap; font-family: monospace; font-size: 0.8rem; }
    .danger-btn { background: #dc2626 !important; }
    .danger-btn:hover { background: #b91c1c !important; }
    .toast { position: fixed; bottom: 1.5rem; right: 1.5rem; z-index: 9999; transition: opacity 0.4s; }
  </style>
</head>
<body class="bg-gray-50 min-h-screen">

  <!-- Header -->
  <header class="gradient-bg text-white shadow-lg">
    <div class="container mx-auto px-6 py-4 flex items-center justify-between">
      <div class="flex items-center space-x-4">
        <i class="fas fa-tools text-3xl"></i>
        <div>
          <h1 class="text-2xl font-bold">Admin Setup</h1>
          <p class="text-sm text-indigo-200">Gestione avanzata endpoint amministrativi</p>
        </div>
      </div>
      <div class="flex space-x-3">
        <a href="/admin/data-dashboard" class="px-4 py-2 bg-white bg-opacity-20 rounded-lg hover:bg-opacity-30 transition text-sm font-medium">
          <i class="fas fa-tachometer-alt mr-1"></i>Dashboard
        </a>
        <a href="/home" class="px-4 py-2 bg-white text-indigo-700 rounded-lg hover:bg-indigo-50 transition text-sm font-medium">
          <i class="fas fa-home mr-1"></i>Home
        </a>
      </div>
    </div>
  </header>

  <main class="container mx-auto px-6 py-8 max-w-5xl">

    <!-- Token Input -->
    <div class="bg-white rounded-xl shadow-sm border-l-4 border-indigo-500 p-6 mb-8 card-hover">
      <div class="flex items-center mb-4">
        <i class="fas fa-key text-indigo-500 text-xl mr-3"></i>
        <h2 class="text-lg font-bold text-gray-800">Admin Secret Token</h2>
      </div>
      <div class="flex gap-3">
        <input
          id="admin-token"
          type="password"
          placeholder="Inserisci ADMIN_SECRET_TOKEN..."
          class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 text-sm"
        />
        <button onclick="toggleTokenVisibility()" class="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm transition">
          <i id="token-eye" class="fas fa-eye text-gray-600"></i>
        </button>
      </div>
      <p class="mt-2 text-xs text-gray-500"><i class="fas fa-shield-alt mr-1"></i>Il token non viene mai inviato al di fuori delle richieste API. Ogni richiesta usa <code>Authorization: Bearer &lt;token&gt;</code>.</p>
    </div>

    <div class="grid md:grid-cols-2 gap-6">

      <!-- ═══ SEZIONE: Diagnostica ═══ -->
      <div class="bg-white rounded-xl shadow-sm p-6 card-hover">
        <h3 class="font-bold text-gray-700 mb-4 flex items-center">
          <i class="fas fa-stethoscope text-blue-500 mr-2"></i>Diagnostica
        </h3>
        <div class="space-y-2">
          <button onclick="apiCall('GET','/api/admin/debug-env')" class="w-full text-left px-4 py-2 bg-blue-50 hover:bg-blue-100 rounded-lg text-sm text-blue-800 transition font-medium">
            <i class="fas fa-eye mr-2"></i>Debug variabili ambiente
          </button>
          <button onclick="apiCall('GET','/api/admin/debug-resend')" class="w-full text-left px-4 py-2 bg-blue-50 hover:bg-blue-100 rounded-lg text-sm text-blue-800 transition font-medium">
            <i class="fas fa-envelope-open-text mr-2"></i>Debug servizio email Resend
          </button>
          <button onclick="apiCall('GET','/api/admin/leads-dashboard')" class="w-full text-left px-4 py-2 bg-blue-50 hover:bg-blue-100 rounded-lg text-sm text-blue-800 transition font-medium">
            <i class="fas fa-chart-bar mr-2"></i>Dati leads dashboard (JSON)
          </button>
        </div>
      </div>

      <!-- ═══ SEZIONE: Inizializzazione DB ═══ -->
      <div class="bg-white rounded-xl shadow-sm p-6 card-hover">
        <h3 class="font-bold text-gray-700 mb-4 flex items-center">
          <i class="fas fa-database text-green-500 mr-2"></i>Inizializzazione Database
        </h3>
        <div class="space-y-2">
          <button onclick="apiCall('POST','/api/admin/init-users')" class="w-full text-left px-4 py-2 bg-green-50 hover:bg-green-100 rounded-lg text-sm text-green-800 transition font-medium">
            <i class="fas fa-users mr-2"></i>Inizializza tabella utenti
          </button>
          <button onclick="apiCall('POST','/api/admin/run-migrations')" class="w-full text-left px-4 py-2 bg-green-50 hover:bg-green-100 rounded-lg text-sm text-green-800 transition font-medium">
            <i class="fas fa-code-branch mr-2"></i>Esegui migrazioni DB
          </button>
          <button onclick="apiCall('POST','/api/admin/init-settings')" class="w-full text-left px-4 py-2 bg-green-50 hover:bg-green-100 rounded-lg text-sm text-green-800 transition font-medium">
            <i class="fas fa-cog mr-2"></i>Inizializza tabella settings
          </button>
          <button onclick="apiCall('POST','/api/admin/add-signature-columns')" class="w-full text-left px-4 py-2 bg-green-50 hover:bg-green-100 rounded-lg text-sm text-green-800 transition font-medium">
            <i class="fas fa-pen-fancy mr-2"></i>Aggiungi colonne firma contratti
          </button>
          <button onclick="apiCall('POST','/api/admin/normalize-settings-values')" class="w-full text-left px-4 py-2 bg-green-50 hover:bg-green-100 rounded-lg text-sm text-green-800 transition font-medium">
            <i class="fas fa-sliders-h mr-2"></i>Normalizza valori settings
          </button>
        </div>
      </div>

      <!-- ═══ SEZIONE: Manutenzione Lead ═══ -->
      <div class="bg-white rounded-xl shadow-sm p-6 card-hover">
        <h3 class="font-bold text-gray-700 mb-4 flex items-center">
          <i class="fas fa-user-tag text-orange-500 mr-2"></i>Manutenzione Lead
        </h3>
        <div class="space-y-2">
          <button onclick="apiCall('POST','/api/admin/fix-fonte-irbema')" class="w-full text-left px-4 py-2 bg-orange-50 hover:bg-orange-100 rounded-lg text-sm text-orange-800 transition font-medium">
            <i class="fas fa-wrench mr-2"></i>Fix campo fonte IRBEMA
          </button>
          <button onclick="apiCall('POST','/api/admin/update-fonte-batch')" class="w-full text-left px-4 py-2 bg-orange-50 hover:bg-orange-100 rounded-lg text-sm text-orange-800 transition font-medium">
            <i class="fas fa-layer-group mr-2"></i>Aggiornamento batch campo fonte
          </button>
          <button onclick="apiCall('POST','/api/admin/sync-form-ecura')" class="w-full text-left px-4 py-2 bg-orange-50 hover:bg-orange-100 rounded-lg text-sm text-orange-800 transition font-medium">
            <i class="fas fa-sync mr-2"></i>Sincronizza form eCura
          </button>
        </div>
      </div>

      <!-- ═══ SEZIONE: Email & Test ═══ -->
      <div class="bg-white rounded-xl shadow-sm p-6 card-hover">
        <h3 class="font-bold text-gray-700 mb-4 flex items-center">
          <i class="fas fa-paper-plane text-purple-500 mr-2"></i>Email & Test
        </h3>
        <div class="space-y-2">
          <button onclick="apiCall('POST','/api/admin/test-email')" class="w-full text-left px-4 py-2 bg-purple-50 hover:bg-purple-100 rounded-lg text-sm text-purple-800 transition font-medium">
            <i class="fas fa-envelope mr-2"></i>Invia email di test
          </button>
          <button onclick="apiCallWithInput('POST','/api/admin/test-trigger/:leadId','leadId','ID del lead da testare')" class="w-full text-left px-4 py-2 bg-purple-50 hover:bg-purple-100 rounded-lg text-sm text-purple-800 transition font-medium">
            <i class="fas fa-bolt mr-2"></i>Test trigger per lead (richiede ID)
          </button>
          <button onclick="apiCallWithInput('POST','/api/admin/resend-completion/:leadId','leadId','ID del lead per reinvio email')" class="w-full text-left px-4 py-2 bg-purple-50 hover:bg-purple-100 rounded-lg text-sm text-purple-800 transition font-medium">
            <i class="fas fa-redo mr-2"></i>Reinvia email completamento (richiede ID)
          </button>
        </div>
      </div>

      <!-- ═══ SEZIONE: Importazione ═══ -->
      <div class="bg-white rounded-xl shadow-sm p-6 card-hover">
        <h3 class="font-bold text-gray-700 mb-4 flex items-center">
          <i class="fas fa-file-import text-teal-500 mr-2"></i>Importazione Dati
        </h3>
        <div class="space-y-2">
          <button onclick="apiCall('POST','/api/admin/import-interactions-json')" class="w-full text-left px-4 py-2 bg-teal-50 hover:bg-teal-100 rounded-lg text-sm text-teal-800 transition font-medium">
            <i class="fas fa-file-code mr-2"></i>Importa interazioni da JSON
          </button>
          <p class="text-xs text-gray-400 pl-2"><i class="fas fa-info-circle mr-1"></i>Import Excel richiede body multipart — usa Hoppscotch per file upload</p>
        </div>
      </div>

      <!-- ═══ SEZIONE: Cleanup ═══ -->
      <div class="bg-white rounded-xl shadow-sm p-6 card-hover">
        <h3 class="font-bold text-gray-700 mb-4 flex items-center">
          <i class="fas fa-broom text-yellow-600 mr-2"></i>Cleanup Dati di Test
        </h3>
        <div class="space-y-2">
          <button onclick="apiCall('POST','/api/admin/cleanup-test-leads')" class="w-full text-left px-4 py-2 bg-yellow-50 hover:bg-yellow-100 rounded-lg text-sm text-yellow-800 transition font-medium">
            <i class="fas fa-trash-alt mr-2"></i>Rimuovi lead di test
          </button>
          <button onclick="apiCall('POST','/api/admin/fix-test-leads')" class="w-full text-left px-4 py-2 bg-yellow-50 hover:bg-yellow-100 rounded-lg text-sm text-yellow-800 transition font-medium">
            <i class="fas fa-tools mr-2"></i>Ripara lead di test
          </button>
          <button onclick="apiCall('POST','/api/admin/restore-real-leads')" class="w-full text-left px-4 py-2 bg-yellow-50 hover:bg-yellow-100 rounded-lg text-sm text-yellow-800 transition font-medium">
            <i class="fas fa-history mr-2"></i>Ripristina lead reali
          </button>
          <button onclick="apiCall('POST','/api/admin/cleanup-test-data')" class="w-full text-left px-4 py-2 bg-yellow-50 hover:bg-yellow-100 rounded-lg text-sm text-yellow-800 transition font-medium">
            <i class="fas fa-eraser mr-2"></i>Rimuovi tutti dati di test
          </button>
        </div>
      </div>

      <!-- ═══ SEZIONE: Azioni Distruttive ═══ -->
      <div class="bg-white rounded-xl shadow-sm p-6 border-l-4 border-red-500 card-hover md:col-span-2">
        <h3 class="font-bold text-red-700 mb-2 flex items-center">
          <i class="fas fa-exclamation-triangle text-red-500 mr-2"></i>Azioni Distruttive — Irreversibili
        </h3>
        <p class="text-xs text-red-600 mb-4">Queste operazioni cancellano dati in modo permanente. Usare con estrema cautela.</p>
        <div class="flex flex-wrap gap-3">
          <button onclick="confirmAndCall('POST','/api/admin/reset-and-regenerate','Conferma RESET COMPLETO e rigenerazione del sistema?')"
            class="danger-btn px-5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-bold transition">
            <i class="fas fa-sync-alt mr-2"></i>Reset &amp; Rigenera
          </button>
          <button onclick="confirmAndCall('POST','/api/admin/clear-database','Conferma SVUOTAMENTO del database? Tutti i dati saranno eliminati.')"
            class="danger-btn px-5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-bold transition">
            <i class="fas fa-bomb mr-2"></i>Svuota Database
          </button>
        </div>
      </div>

    </div>

    <!-- Response Box -->
    <div class="mt-8 bg-white rounded-xl shadow-sm p-6">
      <div class="flex items-center justify-between mb-3">
        <h3 class="font-bold text-gray-700 flex items-center">
          <i class="fas fa-terminal text-gray-500 mr-2"></i>Risposta API
        </h3>
        <div class="flex items-center gap-3">
          <span id="response-status" class="text-xs font-bold px-2 py-1 rounded hidden"></span>
          <button onclick="clearResponse()" class="text-xs text-gray-400 hover:text-gray-600 transition">
            <i class="fas fa-times mr-1"></i>Pulisci
          </button>
        </div>
      </div>
      <div id="response-box" class="bg-gray-900 text-green-400 rounded-lg p-4 min-h-24 text-xs overflow-auto max-h-96">
        <span class="text-gray-500">// In attesa di una richiesta...</span>
      </div>
    </div>

  </main>

  <!-- Toast -->
  <div id="toast" class="toast hidden">
    <div id="toast-inner" class="px-5 py-3 rounded-xl shadow-xl text-white text-sm font-medium"></div>
  </div>

  <script>
    function getToken() {
      return document.getElementById('admin-token').value.trim();
    }

    function toggleTokenVisibility() {
      const input = document.getElementById('admin-token');
      const eye = document.getElementById('token-eye');
      if (input.type === 'password') {
        input.type = 'text';
        eye.classList.replace('fa-eye', 'fa-eye-slash');
      } else {
        input.type = 'password';
        eye.classList.replace('fa-eye-slash', 'fa-eye');
      }
    }

    function showToast(msg, isError) {
      const toast = document.getElementById('toast');
      const inner = document.getElementById('toast-inner');
      inner.textContent = msg;
      inner.className = 'px-5 py-3 rounded-xl shadow-xl text-white text-sm font-medium ' + (isError ? 'bg-red-600' : 'bg-green-600');
      toast.classList.remove('hidden');
      toast.style.opacity = '1';
      setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.classList.add('hidden'), 400);
      }, 3000);
    }

    function setResponseBox(text, status) {
      const box = document.getElementById('response-box');
      const badge = document.getElementById('response-status');
      box.textContent = text;
      badge.classList.remove('hidden', 'bg-green-100', 'text-green-700', 'bg-red-100', 'text-red-700');
      if (status >= 200 && status < 300) {
        badge.className = 'text-xs font-bold px-2 py-1 rounded bg-green-100 text-green-700';
        badge.textContent = status + ' OK';
        box.className = 'bg-gray-900 text-green-400 rounded-lg p-4 min-h-24 text-xs overflow-auto max-h-96';
      } else {
        badge.className = 'text-xs font-bold px-2 py-1 rounded bg-red-100 text-red-700';
        badge.textContent = status + ' ERR';
        box.className = 'bg-gray-900 text-red-400 rounded-lg p-4 min-h-24 text-xs overflow-auto max-h-96';
      }
    }

    function clearResponse() {
      const box = document.getElementById('response-box');
      const badge = document.getElementById('response-status');
      box.textContent = '// In attesa di una richiesta...';
      box.className = 'bg-gray-900 text-green-400 rounded-lg p-4 min-h-24 text-xs overflow-auto max-h-96';
      badge.classList.add('hidden');
    }

    async function apiCall(method, path, body) {
      const token = getToken();
      if (!token) {
        showToast('⚠️ Inserisci prima il token admin', true);
        document.getElementById('admin-token').focus();
        return;
      }
      setResponseBox('// Richiesta in corso...', 200);
      try {
        const opts = {
          method,
          headers: {
            'Authorization': 'Bearer ' + token,
            'Content-Type': 'application/json'
          }
        };
        if (body) opts.body = JSON.stringify(body);
        const res = await fetch(path, opts);
        const text = await res.text();
        let pretty = text;
        try { pretty = JSON.stringify(JSON.parse(text), null, 2); } catch(_) {}
        setResponseBox(pretty, res.status);
        showToast(res.ok ? '✅ Richiesta completata (' + res.status + ')' : '❌ Errore ' + res.status, !res.ok);
      } catch(e) {
        setResponseBox('// Errore di rete: ' + e.message, 500);
        showToast('❌ Errore di rete', true);
      }
    }

    async function apiCallWithInput(method, pathTemplate, paramName, promptText) {
      const value = window.prompt(promptText);
      if (!value) return;
      const path = pathTemplate.replace(':' + paramName, encodeURIComponent(value));
      await apiCall(method, path);
    }

    async function confirmAndCall(method, path, confirmMsg) {
      if (!window.confirm(confirmMsg)) return;
      await apiCall(method, path);
    }
  </script>
</body>
</html>
`
