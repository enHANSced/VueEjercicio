<template>
  <div class="min-h-screen relative overflow-hidden">
    <!-- Animated Background -->
    <div class="fixed inset-0 -z-10">
      <!-- Base gradient -->
      <div class="absolute inset-0 bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500"></div>
      
      <!-- Animated orbs -->
      <div class="absolute top-0 left-0 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
      <div class="absolute top-0 right-0 w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
      <div class="absolute bottom-0 left-1/2 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
    </div>

    <div class="container mx-auto px-4 py-12">
      <!-- Header -->
      <header class="text-center mb-12">
        <h1 class="text-6xl font-bold text-white mb-4 drop-shadow-2xl">
          <span class="bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-200 to-pink-200">
            Gestión de Personas
          </span>
        </h1>
        <p class="text-white/80 text-xl">Sistema moderno con diseño glassmorphism</p>
      </header>

      <!-- Main Content -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
        <!-- Form Card -->
        <div class="glass-card p-8 rounded-3xl backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl hover:shadow-purple-500/20 transition-all duration-500">
          <h2 class="text-3xl font-bold text-white mb-6 flex items-center gap-3">
            <span class="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl flex items-center justify-center">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
              </svg>
            </span>
            {{ editing ? 'Editar Persona' : 'Nueva Persona' }}
          </h2>

          <form @submit.prevent="handleSubmit" class="space-y-6">
            <div class="form-group">
              <label class="block text-white/90 font-semibold mb-2">Nombre</label>
              <input
                v-model="form.nombre"
                type="text"
                required
                class="glass-input w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all"
                placeholder="Ingrese el nombre"
              />
            </div>

            <div class="form-group">
              <label class="block text-white/90 font-semibold mb-2">Edad</label>
              <input
                v-model.number="form.edad"
                type="number"
                required
                min="0"
                class="glass-input w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all"
                placeholder="Ingrese la edad"
              />
            </div>

            <div class="form-group">
              <label class="block text-white/90 font-semibold mb-2">Email</label>
              <input
                v-model="form.email"
                type="email"
                required
                class="glass-input w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all"
                placeholder="correo@ejemplo.com"
              />
            </div>

            <div class="flex gap-3">
              <button
                type="submit"
                class="flex-1 glass-button px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold hover:from-purple-600 hover:to-pink-600 focus:outline-none focus:ring-2 focus:ring-purple-400 transform hover:scale-105 transition-all duration-300 shadow-lg"
              >
                {{ editing ? 'Actualizar' : 'Crear' }}
              </button>
              <button
                v-if="editing"
                type="button"
                @click="cancelEdit"
                class="px-6 py-3 rounded-xl bg-white/10 border border-white/20 text-white font-semibold hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-300"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>

        <!-- List Card -->
        <div class="glass-card p-8 rounded-3xl backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl hover:shadow-pink-500/20 transition-all duration-500">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-3xl font-bold text-white flex items-center gap-3">
              <span class="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-400 rounded-xl flex items-center justify-center">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                </svg>
              </span>
              Lista de Personas
            </h2>
            <span class="px-4 py-2 bg-white/20 rounded-full text-white font-semibold">
              {{ personas.length }}
            </span>
          </div>

          <div v-if="loading" class="text-center py-12">
            <div class="inline-block animate-spin rounded-full h-12 w-12 border-4 border-white/30 border-t-white"></div>
            <p class="text-white/70 mt-4">Cargando...</p>
          </div>

          <div v-else-if="personas.length === 0" class="text-center py-12">
            <svg class="mx-auto h-16 w-16 text-white/30 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path>
            </svg>
            <p class="text-white/70 text-lg">No hay personas registradas</p>
          </div>

          <div v-else class="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
            <div
              v-for="persona in personas"
              :key="persona._id"
              class="glass-item p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/30 transition-all duration-300 transform hover:scale-[1.02] group"
            >
              <div class="flex items-start justify-between">
                <div class="flex-1">
                  <h3 class="text-xl font-bold text-white mb-2 group-hover:text-purple-200 transition-colors">
                    {{ persona.nombre }}
                  </h3>
                  <div class="space-y-1">
                    <p class="text-white/70 flex items-center gap-2">
                      <span class="w-6 h-6 bg-purple-400/30 rounded-lg flex items-center justify-center">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                        </svg>
                      </span>
                      {{ persona.edad }} años
                    </p>
                    <p class="text-white/70 flex items-center gap-2">
                      <span class="w-6 h-6 bg-pink-400/30 rounded-lg flex items-center justify-center">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                    class="p-2.5 rounded-xl bg-blue-500/20 hover:bg-blue-500 text-blue-200 hover:text-white border border-blue-400/30 hover:border-blue-400 transition-all duration-300 transform hover:scale-110"
                    title="Editar"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                    </svg>
                  </button>
                  <button
                    @click="deletePersona(persona._id)"
                    class="p-2.5 rounded-xl bg-red-500/20 hover:bg-red-500 text-red-200 hover:text-white border border-red-400/30 hover:border-red-400 transition-all duration-300 transform hover:scale-110"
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
        <div class="glass-card p-6 rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 text-center transform hover:scale-105 transition-all duration-300">
          <div class="text-4xl font-bold text-white mb-2">{{ personas.length }}</div>
          <div class="text-white/70">Personas Registradas</div>
        </div>
        <div class="glass-card p-6 rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 text-center transform hover:scale-105 transition-all duration-300">
          <div class="text-4xl font-bold text-white mb-2">{{ averageAge }}</div>
          <div class="text-white/70">Edad Promedio</div>
        </div>
        <div class="glass-card p-6 rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 text-center transform hover:scale-105 transition-all duration-300">
          <div class="text-4xl font-bold text-white mb-2">{{ youngestAge }} - {{ oldestAge }}</div>
          <div class="text-white/70">Rango de Edad</div>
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

.glass-card {
  backdrop-filter: blur(16px) saturate(180%);
  -webkit-backdrop-filter: blur(16px) saturate(180%);
}

.glass-input:focus {
  background: rgba(255, 255, 255, 0.15);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
}

.custom-scrollbar::-webkit-scrollbar {
  width: 8px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 10px;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.5);
}
</style>
