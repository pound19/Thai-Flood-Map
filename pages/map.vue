<script setup>
import { ref, onMounted, computed, watch } from "vue"

const config = useRuntimeConfig()
const mapEl = ref(null)
const reports = ref([])
const loading = ref(false)
const error = ref(null)
const minSeverity = ref(0)

let map = null
let circles = []
let infoWindow = null

const filteredReports = computed(() => {
  if (!reports.value) return []
  return reports.value.filter(r => r.severity >= minSeverity.value)
})

const statistics = computed(() => {
  const reportCount = filteredReports.value.length
  if (reportCount === 0) {
    return {
      totalReports: 0,
      averageSeverity: 0
    }
  }
  const totalSeverity = filteredReports.value.reduce((sum, report) => sum + report.severity, 0)
  return {
    totalReports: reportCount,
    averageSeverity: (totalSeverity / reportCount).toFixed(2)
  }
})

function loadGoogle(key) {
  return new Promise((res, rej) => {
    if (window.google?.maps) return res()
    const s = document.createElement("script")
    s.src = `https://maps.googleapis.com/maps/api/js?key=${key}`
    s.onload = res; s.onerror = rej; document.head.appendChild(s)
  })
}

function color(l) { return l >= 5 ? "#d32f2f" : l >= 3 ? "#fbc02d" : "#388e3c" }

function clearCircles() {
  for (const circle of circles) {
    circle.setMap(null)
  }
  circles = []
}

function drawCircles() {
  clearCircles()
  if (!map || !window.google) return

  const g = window.google
  if (!infoWindow) {
    infoWindow = new g.maps.InfoWindow()
  }

  for (const r of filteredReports.value) {
    const circle = new g.maps.Circle({
      map,
      center: { lat: r.latitude, lng: r.longitude },
      radius: r.severity * 5000,
      fillColor: color(r.severity),
      strokeColor: color(r.severity),
      fillOpacity: .35,
      strokeWeight: 2
    })

    g.maps.event.addListener(circle, 'mouseover', () => {
      infoWindow.setContent(`
        <div style="padding: 10px; font-family: Arial, sans-serif; font-size: 14px; line-height: 1.5;">
          <p style="margin: 0 0 5px 0;"><strong>Location:</strong> ${r.location}</p>
          <p style="margin: 0 0 5px 0;"><strong>Province:</strong> ${r.province}</p>
          <p style="margin: 0 0 5px 0;"><strong>District:</strong> ${r.district}</p>
          <p style="margin: 0 0 10px 0;"><strong>Severity:</strong> ${r.severity}</p>
          <a href="https://www.google.com/maps?q=${r.latitude},${r.longitude}" target="_blank" style="color: #1a73e8; text-decoration: none;">View on Google Maps</a>
        </div>
      `)
      infoWindow.setPosition(circle.getCenter())
      infoWindow.open(map)
    })

    g.maps.event.addListener(circle, 'mouseout', () => {
      infoWindow.close()
    })

    circles.push(circle)
  }
}

async function init() {
  loading.value = true
  try {
    reports.value = await $fetch("/api/reports")
    await loadGoogle(config.public.googleMapsApiKey)
    if (!window.google || !window.google.maps) {
      throw new Error('Google Maps not loaded')
    }
    const g = window.google
    map = new g.maps.Map(mapEl.value, { center: { lat: 7, lng: 100.5 }, zoom: 7 })
    drawCircles()
  } catch (e) { console.error(e); error.value = "Map load failed" }
  loading.value = false
}

watch(filteredReports, drawCircles)

onMounted(init)
</script>

<template>
  <v-layout>
    <v-navigation-drawer permanent>
      <v-list>
        <v-list-item title="Filters"></v-list-item>
      </v-list>
      <v-divider></v-divider>
      <div class="pa-4">
        <v-slider
          v-model="minSeverity"
          label="Minimum Severity"
          thumb-label
          step="1"
          min="0"
          max="5"
          ticks="always"
          tick-size="4"
        ></v-slider>
      </div>
      <v-divider></v-divider>
      <v-list>
        <v-list-item title="Statistics"></v-list-item>
      </v-list>
      <v-list density="compact" class="pa-2">
          <v-list-item>
              <v-list-item-title>Total Reports: {{ statistics.totalReports }}</v-list-item-title>
          </v-list-item>
          <v-list-item>
              <v-list-item-title>Average Severity: {{ statistics.averageSeverity }}</v-list-item-title>
          </v-list-item>
      </v-list>
    </v-navigation-drawer>
    <v-main>
      <v-container>
        <v-card>
          <v-card-title class="headline">
            Flood Report Map
          </v-card-title>
          <v-card-text>
            <v-alert v-if="error" type="error" dense>
              {{ error }}
            </v-alert>
            <div class="d-flex justify-center align-center" style="height: 70vh;" v-if="loading">
              <v-progress-circular indeterminate color="primary" size="64"></v-progress-circular>
            </div>
            <div ref="mapEl" style="height: 70vh; width: 100%" v-show="!loading && !error"></div>
          </v-card-text>
        </v-card>
      </v-container>
    </v-main>
  </v-layout>
</template>