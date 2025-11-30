<script setup>
import { ref,onMounted } from "vue"

const config=useRuntimeConfig()
const mapEl=ref(null)
const reports=ref([])
const loading=ref(false)
const error=ref(null)

function loadGoogle(key){
 return new Promise((res,rej)=>{
  if(window.google?.maps) return res()
  const s=document.createElement("script")
  s.src=`https://maps.googleapis.com/maps/api/js?key=${key}`
  s.onload=res;s.onerror=rej;document.head.appendChild(s)
 })
}

function color(l){return l>=5?"#d32f2f":l>=3?"#fbc02d":"#388e3c"}

async function init(){
 loading.value=true
 try{
  reports.value=await $fetch("/api/reports")
  await loadGoogle(config.public.googleMapsApiKey)
  if (!window.google || !window.google.maps) {
    throw new Error('Google Maps not loaded')
  }
  const g=window.google
  const map=new g.maps.Map(mapEl.value,{center:{lat:7,lng:100.5},zoom:7})
  for(const r of reports.value){
   new g.maps.Circle({map,center:{lat:r.latitude,lng:r.longitude},radius:r.severity*5000,
    fillColor:color(r.severity),strokeColor:color(r.severity),fillOpacity:.35,strokeWeight:2})
  }
 }catch(e){console.error(e); error.value="Map load failed"}
 loading.value=false
}

onMounted(init)
</script>

<template>
<h2>Flood Map</h2>
<div v-if="error">{{error}}</div>
<div v-if="loading">Loading...</div>
<div ref="mapEl" style="height:70vh;width:100%"></div>
</template>