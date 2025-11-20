import React, { useState } from "react"
import {Globe, MapPin, Flag, Home, Zap, Shield, Map, Satellite, Database} from 'lucide-react'
import Dashboard from "./components/Dashboard"
import ContinentManager from "./components/ContinentManager"
import CountryManager from "./components/CountryManager"
import CityManager from "./components/CityManager"
import MapView from "./components/MapView"

type TabType = "dashboard" | "continents" | "countries" | "cities" | "map"

function App() {
  const [activeTab, setActiveTab] = useState<TabType>("dashboard")

  const tabs = [
    { id: "dashboard" as TabType, label: "Centro de Comando", icon: Home },
    { id: "continents" as TabType, label: "Continentes", icon: Globe },
    { id: "countries" as TabType, label: "Países", icon: Flag },
    { id: "cities" as TabType, label: "Cidades", icon: MapPin },
    { id: "map" as TabType, label: "Radar Global", icon: Map },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex flex-col">
      {/* Cyber Grid Background */}
      <div className="fixed inset-0 opacity-10">
        <div className="absolute inset-0" 
             style={{
               backgroundImage: `linear-gradient(cyan 1px, transparent 1px), linear-gradient(90deg, cyan 1px, transparent 1px)`,
               backgroundSize: '50px 50px'
             }}
        />
      </div>

      {/* Main Layout with Sidebar */}
      <div className="flex-1 flex">
        {/* Left Sidebar Navigation */}
        <nav className="relative w-80 bg-gray-900/80 backdrop-blur-xl border-r border-cyan-500/30 shadow-lg shadow-cyan-500/20 flex flex-col">
          {/* Logo Header */}
          <div className="p-6 border-b border-cyan-500/30">
            <div className="flex items-center gap-4">
              <div className="relative p-2 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-xl shadow-lg shadow-cyan-500/25">
                <Satellite className="w-8 h-8 text-white" />
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full animate-pulse border-2 border-gray-900" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  GeoMatrix
                </h1>
                <p className="text-xs text-cyan-300/80 font-medium">Sistema de Inteligência Geográfica</p>
              </div>
            </div>
          </div>

          {/* Navigation Menu */}
          <div className="flex-1 p-4">
            <div className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all duration-300 rounded-lg border group ${
                      activeTab === tab.id
                        ? "bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border-cyan-400/50 text-cyan-300 shadow-lg shadow-cyan-500/25"
                        : "border-gray-600/50 text-gray-300 hover:text-white hover:bg-gray-700/50 hover:border-gray-500"
                    }`}
                  >
                    <Icon className={`w-5 h-5 transition-transform duration-300 ${
                      activeTab === tab.id ? "scale-110 text-cyan-400" : "group-hover:scale-105"
                    }`} />
                    <span className="flex-1 text-left">{tab.label}</span>
                    {activeTab === tab.id && (
                      <Zap className="w-4 h-4 text-yellow-400 animate-pulse" />
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Status Indicators */}
          <div className="p-4 border-t border-cyan-500/30">
            <div className="space-y-2">
              <div className="flex items-center gap-2 px-3 py-2 bg-green-500/20 border border-green-500/30 rounded-lg">
                <Shield className="w-4 h-4 text-green-400" />
                <span className="text-green-300 text-sm font-medium">Sistema Ativo</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 bg-cyan-500/20 border border-cyan-500/30 rounded-lg">
                <Database className="w-4 h-4 text-cyan-400" />
                <span className="text-cyan-300 text-sm font-medium">Online</span>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">
          {/* Top Header */}
          <header className="relative bg-gray-800/60 backdrop-blur-lg border-b border-purple-500/30 p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">
                  {tabs.find(tab => tab.id === activeTab)?.label}
                </h2>
                <p className="text-gray-400 text-sm mt-1">
                  {activeTab === "dashboard" && "Centro de comando e controle do sistema"}
                  {activeTab === "continents" && "Gestão e mapeamento de continentes"}
                  {activeTab === "countries" && "Gerenciamento de países"}
                  {activeTab === "cities" && "Administração de cidades"}
                  {activeTab === "map" && "Visualização geográfica e mapas"}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 px-3 py-2 bg-blue-500/20 border border-blue-500/30 rounded-lg">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                  <span className="text-blue-300 text-sm">API Status</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 bg-purple-500/20 border border-purple-500/30 rounded-lg">
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
                  <span className="text-purple-300 text-sm">Maps Engine</span>
                </div>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 p-6 overflow-auto">
            <div className="animate-slideIn">
              {activeTab === "dashboard" && <Dashboard />}
              {activeTab === "continents" && <ContinentManager />}
              {activeTab === "countries" && <CountryManager />}
              {activeTab === "cities" && <CityManager />}
              {activeTab === "map" && <MapView />}
            </div>
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative bg-gray-900/80 backdrop-blur-xl border-t border-cyan-500/30">
        <div className="px-6 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-center sm:text-left">
              <p className="text-cyan-300 font-medium">© 2025 GeoMatrix - Sistema de Inteligência Geográfica</p>
              <p className="text-gray-400 text-sm mt-1">Powered by Advanced Geo-Analytics Engine</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-2 bg-blue-500/20 border border-blue-500/30 rounded-lg">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                <span className="text-blue-300 text-sm">API Status</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 bg-purple-500/20 border border-purple-500/30 rounded-lg">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
                <span className="text-purple-300 text-sm">Database</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 bg-green-500/20 border border-green-500/30 rounded-lg">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-green-300 text-sm">Maps Engine</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
