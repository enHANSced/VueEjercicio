<template>
  <div class="min-h-screen relative overflow-hidden">
    <!-- Animated Background -->
    <div class="fixed inset-0 -z-10">
      <!-- Base gradient - Tonos oscuros y fríos -->
      <div class="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-zinc-950"></div>
      
      <!-- Grid pattern para aspecto más técnico -->
      <div class="absolute inset-0 bg-grid-pattern opacity-10"></div>
      
      <!-- Animated orbs con tonos fríos -->
      <div class="absolute top-0 left-0 w-96 h-96 bg-blue-950 rounded-full mix-blend-lighten filter blur-3xl opacity-30 animate-blob"></div>
      <div class="absolute top-0 right-0 w-96 h-96 bg-slate-800 rounded-full mix-blend-lighten filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div class="absolute bottom-0 left-1/2 w-96 h-96 bg-cyan-950 rounded-full mix-blend-lighten filter blur-3xl opacity-25 animate-blob animation-delay-4000"></div>
    </div>

    <div class="container mx-auto px-4 py-12">
      <!-- Header -->
      <header class="text-center mb-12">
        <h1 class="text-6xl font-bold text-white mb-4 drop-shadow-2xl tracking-tight">
          <span class="bg-clip-text text-transparent bg-gradient-to-r from-slate-200 via-cyan-200 to-slate-300">
            Gestión de Personas
          </span>
        </h1>
        <p class="text-slate-400 text-xl font-light tracking-wide">Sistema moderno con diseño glassmorphism</p>
      </header>

      <!-- Main Content -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
        <!-- Form Card -->
        <div class="glass-card p-8 rounded-lg backdrop-blur-xl bg-slate-900/40 border border-slate-700/50 shadow-2xl shadow-black/50 hover:border-cyan-500/30 transition-all duration-500">
          <h2 class="text-3xl font-bold text-slate-100 mb-6 flex items-center gap-3">
            <span class="w-10 h-10 bg-gradient-to-br from-cyan-600 to-blue-700 rounded-md flex items-center justify-center shadow-lg shadow-cyan-900/50">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
              </svg>
            </span>
            {{ editing ? 'Editar Persona' : 'Nueva Persona' }}
          </h2>

          <form @submit.prevent="handleSubmit" class="space-y-6">
            <div class="form-group">
              <label class="block text-slate-300 font-semibold mb-2 tracking-wide text-sm uppercase">Nombre</label>
              <input
                v-model="form.nombre"
                type="text"
                required
                class="glass-input w-full px-4 py-3 rounded-md bg-slate-800/50 border border-slate-600/50 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all"
                placeholder="Ingrese el nombre"
              />
            </div>

            <div class="form-group">
              <label class="block text-slate-300 font-semibold mb-2 tracking-wide text-sm uppercase">Edad</label>
              <input
                v-model.number="form.edad"
                type="number"
                required
                min="0"
                class="glass-input w-full px-4 py-3 rounded-md bg-slate-800/50 border border-slate-600/50 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all"
                placeholder="Ingrese la edad"
              />
            </div>

            <div class="form-group">
              <label class="block text-slate-300 font-semibold mb-2 tracking-wide text-sm uppercase">Email</label>
              <input
                v-model="form.email"
                type="email"
                required
                class="glass-input w-full px-4 py-3 rounded-md bg-slate-800/50 border border-slate-600/50 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all"
                placeholder="correo@ejemplo.com"
              />
            </div>

            <div class="flex gap-3">
              <button
                type="submit"
                class="flex-1 glass-button px-6 py-3 rounded-md bg-gradient-to-r from-cyan-600 to-blue-700 text-white font-semibold hover:from-cyan-500 hover:to-blue-600 focus:outline-none focus:ring-2 focus:ring-cyan-400 transform hover:scale-[1.02] transition-all duration-300 shadow-lg shadow-cyan-900/50 border border-cyan-500/20"
              >
                {{ editing ? 'Actualizar' : 'Crear' }}
              </button>
              <button
                v-if="editing"
                type="button"
                @click="cancelEdit"
                class="px-6 py-3 rounded-md bg-slate-800/50 border border-slate-600/50 text-slate-300 font-semibold hover:bg-slate-700/50 hover:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-500 transition-all duration-300"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>

        <!-- List Card -->
        <div class="glass-card p-8 rounded-lg backdrop-blur-xl bg-slate-900/40 border border-slate-700/50 shadow-2xl shadow-black/50 hover:border-cyan-500/30 transition-all duration-500 flex flex-col h-[600px]">
          <div class="flex items-center justify-between mb-6 flex-shrink-0">
            <h2 class="text-3xl font-bold text-slate-100 flex items-center gap-3">
              <span class="w-10 h-10 bg-gradient-to-br from-slate-700 to-slate-800 rounded-md flex items-center justify-center shadow-lg border border-slate-600/50">
                <svg class="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                </svg>
              </span>
              Lista de Personas
            </h2>
            <span class="px-4 py-2 bg-slate-800/70 rounded-md text-cyan-400 font-semibold border border-slate-600/50 shadow-inner">
              {{ personas.length }}
            </span>
          </div>

          <div v-if="loading" class="text-center py-12 flex-1 flex items-center justify-center flex-col">
            <div class="inline-block animate-spin rounded-full h-12 w-12 border-4 border-slate-700 border-t-cyan-500"></div>
            <p class="text-slate-400 mt-4 font-light">Cargando...</p>
          </div>

          <div v-else-if="personas.length === 0" class="text-center py-12 flex-1 flex items-center justify-center flex-col">
            <svg class="mx-auto h-16 w-16 text-slate-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path>
            </svg>
            <p class="text-slate-400 text-lg font-light">No hay personas registradas</p>
          </div>

          <div v-else class="space-y-4 overflow-y-auto pr-2 custom-scrollbar flex-1">
            <div
              v-for="persona in personas"
              :key="persona._id"
              class="glass-item p-5 rounded-md bg-slate-800/30 border border-slate-700/40 hover:bg-slate-800/50 hover:border-cyan-500/30 transition-all duration-300 transform hover:translate-x-1 group"
            >
              <div class="flex items-start justify-between">
                <div class="flex-1">
                  <h3 class="text-xl font-bold text-slate-100 mb-2 group-hover:text-cyan-400 transition-colors tracking-tight">
                    {{ persona.nombre }}
                  </h3>
                  <div class="space-y-1">
                    <p class="text-slate-400 flex items-center gap-2 text-sm">
                      <span class="w-6 h-6 bg-slate-700/50 rounded flex items-center justify-center border border-slate-600/30">
                        <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                        </svg>
                      </span>
                      {{ persona.edad }} años
                    </p>
                    <p class="text-slate-400 flex items-center gap-2 text-sm">
                      <span class="w-6 h-6 bg-slate-700/50 rounded flex items-center justify-center border border-slate-600/30">
                        <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                        </svg>
                      </span>
                      {{ persona.email }}
                    </p>
                  </div>
                </div>

                <div class="flex gap-2 ml-4">
                  <button
                    @click="editPersona(persona)"
                    class="p-2.5 rounded-md bg-cyan-900/30 hover:bg-cyan-700 text-cyan-400 hover:text-white border border-cyan-700/50 hover:border-cyan-500 transition-all duration-300 transform hover:scale-105"
                    title="Editar"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                    </svg>
                  </button>
                  <button
                    @click="deletePersona(persona._id)"
                    class="p-2.5 rounded-md bg-red-950/40 hover:bg-red-800 text-red-400 hover:text-white border border-red-800/50 hover:border-red-600 transition-all duration-300 transform hover:scale-105"
                    title="Eliminar"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer Stats -->
      <div class="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <div class="glass-card p-6 rounded-lg backdrop-blur-xl bg-slate-900/40 border border-slate-700/50 text-center transform hover:scale-[1.02] transition-all duration-300 shadow-xl shadow-black/50 hover:border-cyan-500/30">
          <div class="text-4xl font-bold text-cyan-400 mb-2 tracking-tight">{{ personas.length }}</div>
          <div class="text-slate-400 text-sm uppercase tracking-wider font-light">Personas Registradas</div>
        </div>
        <div class="glass-card p-6 rounded-lg backdrop-blur-xl bg-slate-900/40 border border-slate-700/50 text-center transform hover:scale-[1.02] transition-all duration-300 shadow-xl shadow-black/50 hover:border-cyan-500/30">
          <div class="text-4xl font-bold text-cyan-400 mb-2 tracking-tight">{{ averageAge }}</div>
          <div class="text-slate-400 text-sm uppercase tracking-wider font-light">Edad Promedio</div>
        </div>
        <div class="glass-card p-6 rounded-lg backdrop-blur-xl bg-slate-900/40 border border-slate-700/50 text-center transform hover:scale-[1.02] transition-all duration-300 shadow-xl shadow-black/50 hover:border-cyan-500/30">
          <div class="text-4xl font-bold text-cyan-400 mb-2 tracking-tight">{{ youngestAge }} - {{ oldestAge }}</div>
          <div class="text-slate-400 text-sm uppercase tracking-wider font-light">Rango de Edad</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const config = useRuntimeConfig()
const apiBase = config.public.apiBase

const personas = ref([])
const loading = ref(false)
const editing = ref(false)
const form = ref({
  _id: null,
  nombre: '',
  edad: '',
  email: ''
})

const averageAge = computed(() => {
  if (personas.value.length === 0) return 0
  const sum = personas.value.reduce((acc, p) => acc + p.edad, 0)
  return Math.round(sum / personas.value.length)
})

const youngestAge = computed(() => {
  if (personas.value.length === 0) return 0
  return Math.min(...personas.value.map(p => p.edad))
})

const oldestAge = computed(() => {
  if (personas.value.length === 0) return 0
  return Math.max(...personas.value.map(p => p.edad))
})

const fetchPersonas = async () => {
  loading.value = true
  try {
    const response = await fetch(`${apiBase}/personas`)
    personas.value = await response.json()
  } catch (error) {
    console.error('Error fetching personas:', error)
    alert('Error al cargar las personas')
  } finally {
    loading.value = false
  }
}

const handleSubmit = async () => {
  try {
    if (editing.value) {
      const response = await fetch(`${apiBase}/personas/${form.value._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre: form.value.nombre,
          edad: form.value.edad,
          email: form.value.email
        })
      })
      
      if (response.ok) {
        await fetchPersonas()
        resetForm()
        alert('Persona actualizada exitosamente')
      }
    } else {
      const response = await fetch(`${apiBase}/personas`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form.value)
      })
      
      if (response.ok) {
        await fetchPersonas()
        resetForm()
        alert('Persona creada exitosamente')
      }
    }
  } catch (error) {
    console.error('Error:', error)
    alert('Error al guardar la persona')
  }
}

const editPersona = (persona) => {
  form.value = { ...persona }
  editing.value = true
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const deletePersona = async (id) => {
  if (!confirm('¿Está seguro de eliminar esta persona?')) return
  
  try {
    const response = await fetch(`${apiBase}/personas/${id}`, {
      method: 'DELETE'
    })
    
    if (response.ok) {
      await fetchPersonas()
      alert('Persona eliminada exitosamente')
    }
  } catch (error) {
    console.error('Error:', error)
    alert('Error al eliminar la persona')
  }
}

const cancelEdit = () => {
  resetForm()
}

const resetForm = () => {
  form.value = {
    _id: null,
    nombre: '',
    edad: '',
    email: ''
  }
  editing.value = false
}

onMounted(() => {
  fetchPersonas()
})
</script>

<style scoped>
@keyframes blob {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(30px, -50px) scale(1.1);
  }
  66% {
    transform: translate(-20px, 20px) scale(0.9);
  }
}

.animate-blob {
  animation: blob 7s infinite;
}

.animation-delay-2000 {
  animation-delay: 2s;
}

.animation-delay-4000 {
  animation-delay: 4s;
}

.bg-grid-pattern {
  background-image: 
    linear-gradient(to right, rgba(148, 163, 184, 0.1) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(148, 163, 184, 0.1) 1px, transparent 1px);
  background-size: 40px 40px;
}

.glass-card {
  backdrop-filter: blur(16px) saturate(120%);
  -webkit-backdrop-filter: blur(16px) saturate(120%);
}

.glass-input:focus {
  background: rgba(30, 41, 59, 0.6);
  box-shadow: 0 0 0 3px rgba(6, 182, 212, 0.1);
}

.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: rgba(30, 41, 59, 0.3);
  border-radius: 3px;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(6, 182, 212, 0.3);
  border-radius: 3px;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: rgba(6, 182, 212, 0.5);
}
</style>
