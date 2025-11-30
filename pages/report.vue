<template>
  <v-container>
    <v-card class="mx-auto" max-width="800">
      <v-card-title class="headline">Report a Flood Incident</v-card-title>
      <v-card-text>
        <v-form ref="form" v-model="valid">
          <v-autocomplete
            v-model="report.province"
            :items="provinces"
            label="Province"
            :rules="[v => !!v || 'Province is required']"
            required
          ></v-autocomplete>
          <v-autocomplete
            v-model="report.district"
            :items="districts"
            label="District"
            :rules="[v => !!v || 'District is required']"
            :disabled="!report.province"
            required
          ></v-autocomplete>
          <div class="d-flex align-center">
            <span class="mr-4">Severity:</span>
            <v-rating
              v-model="report.severity"
              hover
              :length="5"
              :full-icon="'mdi-star'"
              :empty-icon="'mdi-star-outline'"
              :color="'warning'"
              :item-labels="['1', '2', '3', '4', '5']"
              item-label-position="top"
            ></v-rating>
          </div>
          <v-btn :disabled="!valid" color="success" class="mr-4 mt-4" @click="submit">
            Submit Report
          </v-btn>
          <v-btn color="error" class="mt-4" @click="reset">
            Reset Form
          </v-btn>
        </v-form>
        <v-alert v-if="submissionStatus" :type="submissionStatus.type" class="mt-4">
          {{ submissionStatus.message }}
        </v-alert>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'

const form = ref(null)
const valid = ref(false)
const report = ref({
  province: '',
  district: '',
  severity: 3
})
const submissionStatus = ref(null)
const provinces = ref([])
const districts = ref([])

onMounted(async () => {
  try {
    provinces.value = await $fetch('/api/provinces')
  } catch (error) {
    console.error('Failed to load provinces:', error)
  }
})

watch(() => report.value.province, async (newProvince) => {
  if (newProvince) {
    report.value.district = ''
    try {
      districts.value = await $fetch(`/api/districts?province=${newProvince}`)
    } catch (error) {
      console.error('Failed to load districts:', error)
    }
  } else {
    districts.value = []
  }
})

async function submit() {
  const { valid: isValid } = await form.value.validate()
  if (!isValid) return

  try {
    await $fetch('/api/reports', {
      method: 'POST',
      body: report.value
    })
    submissionStatus.value = { type: 'success', message: 'Report submitted successfully!' }
    reset()
  } catch (error) {
    submissionStatus.value = { type: 'error', message: 'Failed to submit report. Please try again.' }
    console.error(error)
  }
}

function reset() {
  form.value.reset()
  report.value.severity = 3
  submissionStatus.value = null
}
</script>
