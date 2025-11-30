<template>
<v-app>
  <v-app-bar app color="blue-grey darken-4" dark elevation="4">
    <v-app-bar-title class="font-weight-bold">
      <v-icon class="me-2">mdi-water</v-icon>
      FloodTech
    </v-app-bar-title>
    <v-spacer/>
    <NuxtLink to="/">
      <v-btn variant="text" prepend-icon="mdi-view-dashboard">
        Dashboard
      </v-btn>
    </NuxtLink>
    <NuxtLink to="/map">
      <v-btn variant="text" prepend-icon="mdi-map">
        Flood Map
      </v-btn>
    </NuxtLink>
  </v-app-bar>
  <v-main class="grey lighten-5" style="min-height: 100vh;">
    <v-container fluid class="pa-6">
      <slot/>
    </v-container>
  </v-main>
  <v-footer app color="blue-grey darken-4" dark class="text-center">
    <v-col cols="12">
      <small>&copy; 2025 FloodTech - Flood Monitoring System</small>
    </v-col>
  </v-footer>
</v-app>
</template>