<script setup>
import { ref, computed, onMounted } from "vue"
import PieChart from '~/components/PieChart.vue'

const config = useRuntimeConfig()
const reports = ref([])
const loading = ref(false)
const error = ref(null)

const totalReports = computed(() => reports.value.length)
const maxSeverity = computed(() => reports.value.reduce((m, r) => Math.max(m, r.severity || 0), 0))
const avgSeverity = computed(() => {
  if (reports.value.length === 0) return 0
  const sum = reports.value.reduce((s, r) => s + (r.severity || 0), 0)
  return (sum / reports.value.length).toFixed(1)
})
const severityDistribution = computed(() => {
  const dist = { low: 0, medium: 0, high: 0 }
  reports.value.forEach(r => {
    if (r.severity <= 2) dist.low++
    else if (r.severity <= 4) dist.medium++
    else dist.high++
  })
  return dist
})

const chartData = computed(() => ({
  labels: ['Low (1-2)', 'Medium (3-4)', 'High (5+)'],
  datasets: [{
    data: [severityDistribution.value.low, severityDistribution.value.medium, severityDistribution.value.high],
    backgroundColor: ['#4caf50', '#ff9800', '#f44336'],
    borderColor: ['#4caf50', '#ff9800', '#f44336'],
    borderWidth: 1
  }]
}))

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom'
    }
  }
}

onMounted(async () => {
  loading.value = true
  try {
    reports.value = await $fetch("/api/reports")
  } catch (e) {
    error.value = "Failed to load data"
  }
  loading.value = false
})
</script>

<template>
  <div>
    <v-row class="mb-6">
      <v-col cols="12">
        <h1 class="text-h4 font-weight-bold text-blue-grey-darken-4">
          <v-icon class="me-2">mdi-view-dashboard</v-icon>
          Flood Monitoring Dashboard
        </h1>
        <p class="text-subtitle-1 text-grey-darken-1">
          Real-time flood reports and analytics
        </p>
      </v-col>
    </v-row>

    <v-row v-if="loading">
      <v-col cols="12" class="text-center">
        <v-progress-circular indeterminate color="primary" size="64"></v-progress-circular>
        <p class="mt-4">Loading flood data...</p>
      </v-col>
    </v-row>

    <v-alert v-if="error" type="error" class="mb-6">
      {{ error }}
    </v-alert>

    <v-row v-else>
      <v-col cols="12" md="4">
        <v-card elevation="4" class="pa-4 text-center">
          <v-icon size="48" color="blue" class="mb-2">mdi-file-chart</v-icon>
          <h3 class="text-h5 font-weight-bold">{{ totalReports }}</h3>
          <p class="text-subtitle-2 text-grey-darken-1">Total Reports</p>
        </v-card>
      </v-col>
      <v-col cols="12" md="4">
        <v-card elevation="4" class="pa-4 text-center">
          <v-icon size="48" color="orange" class="mb-2">mdi-alert-circle</v-icon>
          <h3 class="text-h5 font-weight-bold">{{ maxSeverity }}</h3>
          <p class="text-subtitle-2 text-grey-darken-1">Max Severity</p>
        </v-card>
      </v-col>
      <v-col cols="12" md="4">
        <v-card elevation="4" class="pa-4 text-center">
          <v-icon size="48" color="green" class="mb-2">mdi-chart-line</v-icon>
          <h3 class="text-h5 font-weight-bold">{{ avgSeverity }}</h3>
          <p class="text-subtitle-2 text-grey-darken-1">Avg Severity</p>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-6">
      <v-col cols="12">
        <v-card elevation="4">
          <v-card-title class="bg-blue-grey-lighten-5">
            <v-icon class="me-2">mdi-chart-pie</v-icon>
            Severity Distribution
          </v-card-title>
          <v-card-text style="height: 300px;">
            <PieChart :chart-data="chartData" :chart-options="chartOptions" />
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>