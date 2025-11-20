import React, { useEffect, useState, useRef } from "react"
import {Globe, Flag, MapPin, TrendingUp, Map, Cloud} from 'lucide-react'
import api from "../lib/api"
import ContinentManager from './ContinentManager'
import CountryManager from './CountryManager'
import CityManager from './CityManager'

interface Stats {
  continents: number
  countries: number
  cities: number
  totalPopulation: number
}

function Dashboard() {
  const [stats, setStats] = useState<Stats>({
    continents: 0,
    countries: 0,
    cities: 0,
    totalPopulation: 0,
  })
  const [weather, setWeather] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const continentModalRef = useRef<((continent?: any) => void) | null>(null)
  const countryModalRef = useRef<((country?: any) => void) | null>(null)
  const cityModalRef = useRef<((city?: any) => void) | null>(null)

  useEffect(() => {
    let mounted = true
    ;(async () => {
      try {
        setLoading(true)
        const [continents, countries, cities, population] = await Promise.all([
          api.fetchContinentCount(),
          api.fetchCountryCount(),
          api.fetchCityCount(),
          api.fetchWorldPopulation(),
        ])
        if (!mounted) return
        setStats({
          continents: Number(continents || 0),
          countries: Number(countries || 0),
          cities: Number(cities || 0),
          totalPopulation: Number(population || 0),
        })
      } catch (err) {
        console.error('Erro ao carregar estatísticas', err)
      } finally {
        if (mounted) setLoading(false)
      }
    })()
    return () => { mounted = false }
  }, [])

  const statsCards = [
    {
      title: "Continentes Mapeados",
      value: stats.continents,
      icon: Globe,
      color: "from-emerald-500 to-green-600",
      glowColor: "shadow-emerald-500/50",
      textColor: "text-emerald-400",
      borderColor: "border-emerald-500/30",
    },
    {
      title: "Países Catalogados",
      value: stats.countries,
      icon: Flag,
      color: "from-cyan-500 to-blue-600",
      glowColor: "shadow-cyan-500/50",
      textColor: "text-cyan-400",
      borderColor: "border-cyan-500/30",
    },
    {
      title: "Cidades Registradas",
      value: stats.cities,
      icon: MapPin,
      color: "from-orange-500 to-red-600",
      glowColor: "shadow-orange-500/50",
      textColor: "text-orange-400",
      borderColor: "border-orange-500/30",
    },
    {
      title: "População Global Total",
      value: stats.totalPopulation.toLocaleString("pt-BR"),
      icon: TrendingUp,
      color: "from-purple-500 to-pink-600",
      glowColor: "shadow-purple-500/50",
      textColor: "text-purple-400",
      borderColor: "border-purple-500/30",
    },
  ]

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="relative bg-gray-800/60 backdrop-blur-lg rounded-xl p-8 border border-cyan-500/30 shadow-xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10" />
        <div className="relative flex items-start justify-between">
          <div>
            <h2 className="text-4xl font-bold mb-3 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Centro de Comando GeoMatrix
            </h2>
            <p className="text-gray-300 max-w-2xl text-lg leading-relaxed">
              Sistema avançado de inteligência geográfica. Monitore continentes, países e cidades em tempo real 
              com visualização holográfica e integração de dados globais.
            </p>
            <div className="mt-4 flex items-center gap-2 px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-full w-fit">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-green-300 text-sm font-medium">Sistema Operacional</span>
            </div>
          </div>
          <div className="relative">
            <Map className="w-24 h-24 text-cyan-500/30" />
            <div className="absolute inset-0 bg-cyan-500/20 blur-xl rounded-full animate-pulse" />
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className={`relative bg-gray-800/60 backdrop-blur-lg rounded-xl p-6 border ${stat.borderColor} shadow-xl hover:scale-105 transition-all duration-500 group overflow-hidden`}>
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
              <div className="relative flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-400 mb-2">{stat.title}</p>
                  <p className={`text-2xl font-bold ${stat.textColor} transition-all duration-300 group-hover:text-white`}>
                    {loading ? (
                      <span className="animate-pulse">•••</span>
                    ) : (
                      stat.value
                    )}
                  </p>
                </div>
                <div className={`p-3 bg-gradient-to-br ${stat.color} rounded-lg shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            </div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="relative bg-gray-800/60 backdrop-blur-lg rounded-xl p-6 border border-cyan-500/30 shadow-xl shadow-cyan-500/20">
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-xl" />
          <div className="relative">
            <h3 className="text-xl font-bold text-cyan-300 mb-6 flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg">
                <Globe className="w-5 h-5 text-white" />
              </div>
              Operações Rápidas
            </h3>
            <div className="space-y-4">
              <button 
                onClick={() => continentModalRef.current?.()} 
                className="w-full flex items-center gap-4 p-4 rounded-lg border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 hover:border-emerald-400 transition-all duration-300 group"
              >
                <div className="p-2 bg-gradient-to-br from-emerald-500 to-green-600 rounded-lg group-hover:scale-110 transition-transform duration-300">
                  <Globe className="w-5 h-5 text-white" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-emerald-300 group-hover:text-white transition-colors">Mapear Continente</p>
                  <p className="text-sm text-gray-400">Registrar nova massa continental</p>
                </div>
              </button>
              
              <button 
                onClick={() => countryModalRef.current?.()} 
                className="w-full flex items-center gap-4 p-4 rounded-lg border border-cyan-500/30 bg-cyan-500/10 hover:bg-cyan-500/20 hover:border-cyan-400 transition-all duration-300 group"
              >
                <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg group-hover:scale-110 transition-transform duration-300">
                  <Flag className="w-5 h-5 text-white" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-cyan-300 group-hover:text-white transition-colors">Catalogar País</p>
                  <p className="text-sm text-gray-400">Adicionar novo país ao sistema</p>
                </div>
              </button>
              
              <button 
                onClick={() => cityModalRef.current?.()} 
                className="w-full flex items-center gap-4 p-4 rounded-lg border border-orange-500/30 bg-orange-500/10 hover:bg-orange-500/20 hover:border-orange-400 transition-all duration-300 group"
              >
                <div className="p-2 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg group-hover:scale-110 transition-transform duration-300">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-orange-300 group-hover:text-white transition-colors">Registrar Cidade</p>
                  <p className="text-sm text-gray-400">Incluir nova cidade urbana</p>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* API Integration Info */}
        <div className="relative bg-gray-800/60 backdrop-blur-lg rounded-xl p-6 border border-purple-500/30 shadow-xl shadow-purple-500/20">
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-xl" />
          <div className="relative">
            <h3 className="text-xl font-bold text-purple-300 mb-6 flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg">
                <Cloud className="w-5 h-5 text-white" />
              </div>
              Conexões Ativas
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-lg border border-green-500/30 bg-green-500/10">
                <div className="p-2 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg">
                  <Flag className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-green-300">Sistema de Países</p>
                  <p className="text-sm text-gray-400">Base de dados global de países</p>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-xs text-green-300 font-medium">ATIVO</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 rounded-lg border border-blue-500/30 bg-blue-500/10">
                <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg">
                  <Cloud className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-blue-300">Motor Climático</p>
                  <p className="text-sm text-gray-400">Dados meteorológicos em tempo real</p>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                    <span className="text-xs text-blue-300 font-medium">SINCRONIZADO</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 rounded-lg border border-purple-500/30 bg-purple-500/10">
                <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg">
                  <Map className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-purple-300">Engine Cartográfico</p>
                  <p className="text-sm text-gray-400">Renderização de mapas interativos</p>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
                    <span className="text-xs text-purple-300 font-medium">OPERACIONAL</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hidden managers so Dashboard can open the create modals. Use offscreen positioning
          instead of display:none so the modal overlays (position:fixed) can appear. */}
      <div style={{ position: 'absolute', left: -9999, top: -9999, width: 1, height: 1, overflow: 'hidden' }}>
        <ContinentManager openModalRef={continentModalRef} />
        <CountryManager openModalRef={countryModalRef} />
        <CityManager openModalRef={cityModalRef} />
      </div>
    </div>
  )
}

export default Dashboard
