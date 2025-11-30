<template>
  <v-container>
    <v-card class="mx-auto" max-width="800">
      <v-card-title class="headline">Report a Flood Incident</v-card-title>
      <v-card-text>
        <v-form ref="form" v-model="valid">
          <v-text-field
            v-model="report.location"
            label="Location"
            :rules="[v => !!v || 'Location is required']"
            required
          ></v-text-field>
          <v-text-field
            v-model="report.province"
            label="Province"
            :rules="[v => !!v || 'Province is required']"
            required
          ></v-text-field>
          <v-text-field
            v-model="report.district"
            label="District"
            :rules="[v => !!v || 'District is required']"
            required
          ></v-text-field>
          <v-slider
            v-model="report.severity"
            label="Severity"
            thumb-label
            step="1"
            min="1"
            max="5"
            ticks="always"
            tick-size="4"
          ></v-slider>
          <v-btn :disabled="!valid" color="success" class="mr-4" @click="submit">
            Submit Report
          </v-btn>
          <v-btn color="error" @click="reset">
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
import { ref } from 'vue'

const form = ref(null)
const valid = ref(false)
const report = ref({
  location: '',
  province: '',
  district: '',
  severity: 1
})
const submissionStatus = ref(null)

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
  submissionStatus.value = null
}
</script>
