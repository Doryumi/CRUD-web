import React, { useEffect, useState } from "react"
import {Globe, Plus, Edit2, Trash2, Search, X} from 'lucide-react'
import { fetchContinents, createContinent, updateContinent, deleteContinent } from "../lib/api"

interface Continent {
  id: string
  nome: string
  descricao: string
}

function ContinentManager({
  openModalRef,
}: {
  openModalRef?: React.MutableRefObject<((continent?: any) => void) | null>
}) {
  const [continents, setContinents] = useState<Continent[]>([])
  
  const [showModal, setShowModal] = useState(false)
  const [editingContinent, setEditingContinent] = useState<Continent | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [formData, setFormData] = useState({ nome: "", descricao: "" })
  
  useEffect(() => {
    // load continents from backend
    let mounted = true
    ;(async () => {
      try {
        const data = await fetchContinents()
        if (mounted) setContinents(data)
      } catch (err: any) {
        console.error('Erro ao buscar continentes', err)
        // usuário deve garantir CORS no backend
      }
    })()
    return () => {
      mounted = false
    }
  }, [])

  const filteredContinents = continents.filter((continent) =>
    continent.nome.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    ;(async () => {
      try {
        if (editingContinent) {
          const updated = await updateContinent(editingContinent.id, formData)
          setContinents(continents.map((c) => (c.id === updated.id ? updated : c)))
        } else {
          const created = await createContinent(formData)
          setContinents((prev) => [...prev, created])
        }
        closeModal()
      } catch (err: any) {
        console.error('Erro ao salvar continente', err)
        alert('Erro ao salvar continente. Verifique o backend e CORS.')
      }
    })()
  }

  const handleDelete = (id: string) => {
    if (window.confirm("Tem certeza que deseja excluir este continente?")) {
      ;(async () => {
        try {
          await deleteContinent(id)
          setContinents((prev) => prev.filter((c) => c.id !== id))
        } catch (err: any) {
          console.error('Erro ao deletar continente', err)
          alert('Erro ao excluir continente. Verifique o backend e CORS.')
        }
      })()
    }
  }

  const openModal = (continent?: Continent) => {
    if (continent) {
      setEditingContinent(continent)
      setFormData({ nome: continent.nome, descricao: continent.descricao })
    } else {
      setEditingContinent(null)
      setFormData({ nome: "", descricao: "" })
    }
    setShowModal(true)
  }

  useEffect(() => {
    if (openModalRef) {
      openModalRef.current = openModal
    }
    return () => {
      if (openModalRef) openModalRef.current = null
    }
  }, [openModalRef])

  const closeModal = () => {
    setShowModal(false)
    setEditingContinent(null)
    setFormData({ nome: "", descricao: "" })
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="relative bg-gray-800/60 backdrop-blur-lg rounded-2xl p-8 border border-emerald-500/30 shadow-2xl shadow-emerald-500/20">
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl" />
        <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl shadow-lg">
              <Globe className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent">
                Mapeamento Continental
              </h2>
              <p className="text-gray-300 mt-1">Sistema de gestão de massas continentais</p>
            </div>
          </div>
          <button
            onClick={() => openModal()}
            className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-lg hover:from-emerald-600 hover:to-green-700 transition-all duration-300 shadow-lg shadow-emerald-500/25 hover:scale-105"
          >
            <Plus className="w-5 h-5" />
            Mapear Continente
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative bg-gray-800/40 backdrop-blur-lg rounded-xl p-6 border border-gray-600/30">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Escanear continentes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-gray-900/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300"
          />
        </div>
      </div>

      {/* Continents List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredContinents.map((continent) => (
          <div
            key={continent.id}
            className="relative bg-gray-800/60 backdrop-blur-lg rounded-xl p-6 border border-emerald-500/30 shadow-xl shadow-emerald-500/20 hover:shadow-emerald-500/40 transition-all duration-300 hover:scale-105 group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-xl" />
            <div className="relative">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-gradient-to-br from-emerald-500 to-green-600 rounded-lg shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => openModal(continent)}
                    className="p-2 text-cyan-400 hover:bg-cyan-500/20 hover:text-cyan-300 rounded-lg transition-all duration-300 border border-cyan-500/30"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(continent.id)}
                    className="p-2 text-red-400 hover:bg-red-500/20 hover:text-red-300 rounded-lg transition-all duration-300 border border-red-500/30"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <h3 className="text-xl font-bold text-emerald-300 mb-2 group-hover:text-white transition-colors">
                {continent.nome}
              </h3>
              <p className="text-gray-400 leading-relaxed">{continent.descricao}</p>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />
            </div>
          </div>
        ))}
      </div>

      {filteredContinents.length === 0 && (
        <div className="relative bg-gray-800/40 backdrop-blur-lg rounded-xl p-12 text-center border border-gray-600/30">
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-xl" />
          <div className="relative">
            <Globe className="w-16 h-16 text-gray-500 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">Nenhum continente mapeado</p>
            <p className="text-gray-500 text-sm mt-2">Inicie o mapeamento global adicionando continentes</p>
          </div>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="relative bg-gray-900/90 backdrop-blur-xl rounded-2xl max-w-md w-full p-8 shadow-2xl border border-emerald-500/30">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl" />
            <div className="relative">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-br from-emerald-500 to-green-600 rounded-lg">
                    <Globe className="w-6 h-6 text-white" />
                  </div>
                  {editingContinent ? "Atualizar Continente" : "Mapear Continente"}
                </h3>
                <button 
                  onClick={closeModal} 
                  className="p-2 hover:bg-gray-700/50 rounded-lg transition-all duration-300 text-gray-400 hover:text-white border border-gray-600/50"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-emerald-300 mb-3">
                    Identificação Continental *
                  </label>
                  <input
                    type="text"
                    value={formData.nome}
                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-800/60 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300"
                    placeholder="Nome do continente"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-emerald-300 mb-3">
                    Especificações Geográficas *
                  </label>
                  <textarea
                    value={formData.descricao}
                    onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 bg-gray-800/60 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 resize-none"
                    placeholder="Descrição detalhada do continente"
                    required
                  />
              </div>

                <div className="flex gap-4 pt-6">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="flex-1 px-6 py-3 border border-gray-600/50 text-gray-300 rounded-lg hover:bg-gray-700/50 hover:text-white transition-all duration-300"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-lg hover:from-emerald-600 hover:to-green-700 transition-all duration-300 shadow-lg shadow-emerald-500/25"
                  >
                    {editingContinent ? "Atualizar" : "Mapear"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ContinentManager
