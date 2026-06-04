<template>
  <div class="min-h-screen bg-[#0b0907] text-[#f5f2eb] flex flex-col font-sans selection:bg-amber-800 selection:text-amber-100">
    <!-- Header -->
    <header class="sticky top-0 z-50 backdrop-blur-md bg-[#0b0907]/80 border-b border-[#221a14] px-6 py-4">
      <div class="max-w-7xl mx-auto flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="h-10 w-10 rounded-xl bg-gradient-to-tr from-amber-600 to-amber-900 flex items-center justify-center shadow-lg border border-amber-500/20">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-amber-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M14 12H8m6 0a3 3 0 10-6 0v2a3 3 0 006 0v-2z" />
            </svg>
          </div>
          <div>
            <h1 class="text-xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-100 to-stone-400">
              CRAFT &amp; BEAN AI
            </h1>
            <p class="text-xs text-stone-500 font-mono uppercase tracking-wider">Neural Brand Architect</p>
          </div>
        </div>
        <div class="text-xs text-stone-400 bg-stone-950/60 border border-stone-800 px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 font-mono">
          <span class="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          GPT-4o · Free Logo AI
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="flex-grow max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

      <!-- Left Column: Settings Form -->
      <section class="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-24">
        <div class="bg-stone-900/40 backdrop-blur-md border border-stone-800/80 rounded-2xl p-6 flex flex-col gap-5 shadow-2xl">
          <div class="border-b border-stone-800 pb-3">
            <h2 class="text-base font-semibold text-amber-200">Brand Parameters</h2>
            <p class="text-xs text-stone-500">Provide details to customize the AI naming model</p>
          </div>

          <UForm :state="form" @submit="onSubmit" class="space-y-4">
            <!-- Style Selector -->
            <UFormField label="Aesthetic Style" name="style" class="flex flex-col gap-1.5">
              <USelect
                v-model="form.style"
                :options="['Modern', 'Vintage', 'Minimalist', 'Cozy', 'Industrial']"
                class="w-full"
                size="md"
              />
            </UFormField>

            <!-- Theme / Concept -->
            <UFormField label="Theme / Concept" name="theme" class="flex flex-col gap-1.5">
              <UInput
                v-model="form.theme"
                placeholder="e.g., Filipino-inspired café-bakery"
                class="w-full"
                size="md"
              />
            </UFormField>

            <!-- Location -->
            <UFormField label="Location / Neighborhood" name="location" class="flex flex-col gap-1.5">
              <UInput
                v-model="form.location"
                placeholder="e.g., Quezon City, Makati"
                class="w-full"
                size="md"
              />
            </UFormField>

            <!-- Target Audience -->
            <UFormField label="Target Audience" name="audience" class="flex flex-col gap-1.5">
              <UInput
                v-model="form.audience"
                placeholder="e.g., students, remote workers, coffee geeks"
                class="w-full"
                size="md"
              />
            </UFormField>

            <!-- Vibe / Keywords -->
            <UFormField label="Vibe / Keywords" name="vibe" class="flex flex-col gap-1.5">
              <UInput
                v-model="form.vibe"
                placeholder="e.g., rustic, high-energy, pet-friendly"
                class="w-full"
                size="md"
              />
            </UFormField>

            <!-- Brew Button -->
            <button
              type="submit"
              :disabled="isLoading"
              class="w-full relative py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-amber-600 to-amber-800 hover:from-amber-500 hover:to-amber-700 text-[#0b0907] transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:pointer-events-none shadow-lg shadow-amber-950/40 overflow-hidden flex items-center justify-center gap-2 mt-6"
            >
              <div v-if="isLoading" class="absolute inset-0 bg-[#f5f2eb]/10 shimmer-effect"></div>
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547" />
              </svg>
              <span>{{ isLoading ? 'BREWING BRAND SUITE...' : 'BREW BRAND SUITE' }}</span>
            </button>
          </UForm>
        </div>

      </section>

      <!-- Right Column: Results -->
      <section class="lg:col-span-8 flex flex-col gap-4">

        <!-- Loading brewing screen -->
        <div v-if="isLoading" class="bg-stone-900/40 border border-stone-800/80 rounded-2xl p-12 flex flex-col items-center justify-center text-center shadow-2xl min-h-[450px]">
          <div class="relative w-16 h-16 mb-6">
            <div class="absolute inset-0 rounded-full border-4 border-amber-600/30 border-t-amber-500 animate-spin"></div>
            <div class="absolute inset-2 rounded-full bg-stone-950 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707" />
              </svg>
            </div>
          </div>
          <h3 class="text-lg font-semibold text-amber-200 mb-1 font-mono uppercase tracking-widest">{{ loadingStatus }}</h3>
          <p class="text-xs text-stone-500 max-w-sm">Generating brand names, taglines, color palettes, and narrative concepts via SKILL.md...</p>
        </div>

        <!-- Brand Results -->
        <template v-else-if="brands.length > 0">
          <!-- Section header -->
          <div class="flex justify-between items-center px-1">
            <div>
              <h2 class="text-base font-semibold text-amber-200">AI Generated Brand Concepts</h2>
              <p class="text-xs text-stone-500">Based on your SKILL.md framework · {{ brands.length }} concepts generated</p>
            </div>
            <button @click="clearResults" class="text-xs text-stone-500 hover:text-stone-300 transition underline">
              Reset
            </button>
          </div>

          <!-- Brand Cards -->
          <div
            v-for="(brand, idx) in brands"
            :key="brand.name"
            class="brand-card bg-stone-900/50 border border-stone-800/80 rounded-2xl p-5 shadow-xl hover:border-amber-800/30 transition-all duration-300"
            :style="{ animationDelay: idx * 80 + 'ms' }"
          >
            <!-- Card Header: Number + Name + Tagline -->
            <div class="flex items-start justify-between gap-2 mb-3">
              <div class="flex-1">
                <span class="text-[10px] font-mono text-stone-600 uppercase tracking-widest"># {{ String(idx + 1).padStart(2, '0') }}</span>
                <h3 class="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-100 leading-tight mt-0.5">
                  {{ brand.name }}
                </h3>
                <span class="text-xs font-mono text-amber-500 uppercase tracking-widest mt-0.5 block">{{ brand.tagline }}</span>
              </div>
              <!-- Recommendation badge -->
              <div v-if="recommendation && recommendation.name === brand.name" class="flex-shrink-0">
                <span class="text-[10px] font-mono text-amber-400 bg-amber-950/30 border border-amber-700/30 px-2 py-1 rounded-lg uppercase tracking-widest">
                  🏆 Top Pick
                </span>
              </div>

              
            </div>

            <!-- Color Swatches -->
            <div class="flex flex-wrap gap-2 mb-3">
              <span
                v-for="color in brand.colors"
                :key="color"
                class="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg bg-stone-950/70 border border-stone-800 font-mono text-[10px] text-stone-400"
              >
                <span :style="{ backgroundColor: color }" class="w-3 h-3 rounded-sm inline-block border border-stone-700/40 flex-shrink-0"></span>
                {{ color }}
              </span>
            </div>

            <!-- Concept Description -->
            <p class="text-xs text-stone-400 leading-relaxed font-light mb-4">{{ brand.concept }}</p>

            <!-- Logo Section -->
            <div class="border-t border-stone-800/60 pt-4">

              <!-- State: No logo generated yet -->
              <template v-if="!logoStates[brand.name]">
                  <button
                  @click="generateLogo(brand, idx)"
                  class="group flex items-center gap-2 px-4 py-2.5 rounded-xl bg-stone-800/50 border border-stone-700/50 hover:border-emerald-600/50 hover:bg-stone-800/80 text-xs text-stone-300 hover:text-emerald-300 transition-all duration-200 font-medium"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5 text-stone-500 group-hover:text-emerald-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Generate Free Logo
                  <span class="ml-auto text-[10px] text-emerald-600 font-mono bg-emerald-950/40 border border-emerald-800/40 px-1.5 py-0.5 rounded">FREE</span>
                </button>
              </template>

              <!-- State: Logo loading -->
              <template v-else-if="logoStates[brand.name].loading">
                  <div class="flex items-center gap-3 py-2 px-1">
                    <div class="w-4 h-4 border-2 border-emerald-500/30 border-t-emerald-400 rounded-full animate-spin flex-shrink-0"></div>
                    <div>
                      <span class="text-xs text-stone-400 font-mono block">Generating brand logo...</span>
                      <span class="text-[10px] text-stone-600">SVG · Free · Instant · No external API</span>
                    </div>
                  </div>
              </template>

              <!-- State: Logo error -->
              <template v-else-if="logoStates[brand.name].error">
                <div class="flex items-center gap-3 text-xs">
                  <span class="text-red-400">⚠ {{ logoStates[brand.name].error }}</span>
                  <button @click="generateLogo(brand)" class="text-stone-500 hover:text-amber-400 underline transition">Retry</button>
                </div>
              </template>

              <!-- State: Logo generated -->
              <template v-else-if="logoStates[brand.name]?.url">
                <div class="flex flex-col gap-3">
                  <div class="flex items-center justify-between">
                      <span class="text-[10px] font-mono text-emerald-500/80 uppercase tracking-widest flex items-center gap-1.5">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                        </svg>
                        SVG Logo · Generated Free
                      </span>
                      <button @click="generateLogo(brand)" class="text-[10px] text-stone-500 hover:text-emerald-400 transition underline">Regenerate</button>
                    </div>

                    <!-- Logo image: base64 data URL loads instantly from API response -->
                    <div class="rounded-xl overflow-hidden border border-stone-700/50 bg-white shadow-lg shadow-black/30">
                      <img
                        :src="logoStates[brand.name].url"
                        :alt="brand.name + ' AI generated logo'"
                        class="w-full object-contain max-h-72"
                      />
                    </div>

                  <!-- Download button for base64 data URL -->
                  <a
                    :href="logoStates[brand.name].url"
                    :download="brand.name.replace(/\s+/g, '-').toLowerCase() + '-logo.svg'"
                    class="inline-flex items-center gap-1.5 text-[11px] text-stone-500 hover:text-emerald-400 transition w-fit"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download SVG logo (scalable vector)
                  </a>
                </div>
              </template>

            </div>
          </div>

          <!-- Recommendation Card -->
          <div v-if="recommendation" class="bg-amber-950/20 border border-amber-500/30 p-5 rounded-2xl shadow-lg shadow-amber-950/15">
            <div class="flex items-start gap-3">
              <span class="text-xl leading-none mt-0.5">🏆</span>
              <div>
                <p class="text-[10px] font-mono text-amber-500 uppercase tracking-widest mb-1">Top Recommendation</p>
                <p class="text-sm font-semibold text-amber-200">{{ recommendation.name }}</p>
                <p class="text-xs text-stone-400 mt-1 leading-relaxed">{{ recommendation.reason }}</p>
              </div>
            </div>
          </div>

        </template>

        <!-- Empty / Placeholder State -->
        <div v-else class="bg-stone-900/40 border border-stone-800/80 rounded-2xl p-12 flex flex-col items-center justify-center text-center shadow-2xl min-h-[450px]">
          <div class="h-16 w-16 rounded-full bg-stone-950 border border-stone-800 flex items-center justify-center mb-4 text-stone-700">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 9.172V5L8 4z" />
            </svg>
          </div>
          <h3 class="text-sm font-semibold text-stone-400">No Concepts Brewed Yet</h3>
          <p class="text-xs text-stone-600 max-w-xs mt-1 font-light">
            Select your parameters on the left and click "Brew Brand Suite" to run the neural model.
          </p>
          <p class="text-[10px] text-stone-700 mt-3 font-mono">GPT-4o branding · Free AI logos · SKILL.md powered</p>
        </div>

      </section>
    </main>

    <!-- Footer -->
    <footer class="border-t border-[#221a14] py-4 px-6 mt-6 bg-[#0b0907] text-[11px] text-stone-600 text-center">
      <p>&copy; 2026 CRAFT &amp; BEAN. Powered by GPT-4o + Pollinations.ai (Free), Nuxt UI 4, and Tailwind CSS 4.</p>
    </footer>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const form = ref({
  style: 'Modern',
  theme: '',
  location: '',
  audience: '',
  vibe: ''
})

const brands = ref([])
const recommendation = ref(null)
const isLoading = ref(false)
const loadingStatus = ref('Initializing...')

// Tracks logo state per brand name: { loading, url, error }
const logoStates = reactive({})
// Tracks whether the image has finished loading from CDN
const imageLoaded = reactive({})

function clearResults() {
  brands.value = []
  recommendation.value = null
  Object.keys(logoStates).forEach(k => delete logoStates[k])
  Object.keys(imageLoaded).forEach(k => delete imageLoaded[k])
}

const statusOptions = [
  'Measuring water pressure...',
  'Grinding select beans...',
  'Extracting creative compounds...',
  'Frothing naming structures...',
  'Pouring brand taglines...',
  'Serving recommendations...'
]

async function onSubmit() {
  isLoading.value = true
  clearResults()

  let statusIndex = 0
  loadingStatus.value = statusOptions[0]
  const statusInterval = setInterval(() => {
    statusIndex = (statusIndex + 1) % statusOptions.length
    loadingStatus.value = statusOptions[statusIndex]
  }, 1200)

  try {
    const response = await $fetch('/api/generate-brand', {
      method: 'POST',
      body: form.value
    })
    brands.value = response.brands || []
    recommendation.value = response.recommendation || null
  } catch (error) {
    console.error('Submission failed:', error)
    brands.value = []
  } finally {
    clearInterval(statusInterval)
    isLoading.value = false
  }
}

async function generateLogo(brand, brandIndex = 0) {
  logoStates[brand.name] = { loading: true, url: null, error: null }
  try {
    const response = await $fetch('/api/generate-logo', {
      method: 'POST',
      body: {
        brandName: brand.name,
        tagline: brand.tagline,
        style: form.value.style,
        colors: brand.colors,
        concept: brand.concept,
        brandIndex   // ← each brand gets a unique icon (0=cup 1=beans 2=pour-over 3=leaf 4=star)
      }
    })
    logoStates[brand.name] = { loading: false, url: response.imageUrl, error: null }
  } catch (err) {
    console.error('Logo generation failed:', err)
    logoStates[brand.name] = {
      loading: false,
      url: null,
      error: err?.data?.statusMessage || 'Logo generation failed. Try again.'
    }
  }
}
</script>

<style scoped>
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.brand-card {
  animation: fadeIn 0.45s cubic-bezier(0.16, 1, 0.3, 1) both;
}
</style>