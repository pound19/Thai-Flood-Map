<script setup>
import { ref,computed,onMounted } from "vue"

const config = useRuntimeConfig()
const reports=ref([])
const loading=ref(false)
const error=ref(null)

const totalReports=computed(()=>reports.value.length)
const maxSeverity=computed(()=>reports.value.reduce((m,r)=>Math.max(m,r.severity||0),0))

onMounted(async()=>{
  loading.value=true
  try{
    reports.value=await $fetch("/api/reports",{baseURL:config.public.apiBase})
  }catch(e){error.value="Failed to load data"}
  loading.value=false
})
</script>

<template>
<h2>Dashboard</h2>
<div>Total Reports: {{totalReports}}</div>
<div>Max Severity: {{maxSeverity}}</div>
<div v-if="loading">Loading...</div>
<div v-if="error">{{error}}</div>
</template>