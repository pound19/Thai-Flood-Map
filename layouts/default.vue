<template>
  <v-app>
    <v-app-bar app color="primary" dark elevation="4">
      <v-app-bar-title class="font-weight-bold">
        <v-icon class="me-2">mdi-water</v-icon>
        FloodTech
      </v-app-bar-title>
      <v-spacer />
      <v-btn to="/" text>
        <v-icon left class="mr-2">mdi-view-dashboard</v-icon>
        Dashboard
      </v-btn>
      <v-btn to="/map" text>
        <v-icon left class="mr-2">mdi-map</v-icon>
        Flood Map
      </v-btn>
      <v-btn to="/report" text>
        <v-icon left class="mr-2">mdi-alert-plus</v-icon>
        Report Flood
      </v-btn>
      <v-btn to="/blog" text>
        <v-icon left class="mr-2">mdi-post</v-icon>
        Blog
      </v-btn>
    </v-app-bar>
    <v-main style="background-color: #f5f5f5; min-height: 100vh;">
      <v-container fluid class="pa-6">
        <slot />
      </v-container>
    </v-main>
    <v-footer app color="primary" dark class="text-center">
      <v-col cols="12">
        <small>&copy; {{ new Date().getFullYear() }} FloodTech - Flood Monitoring System</small>
      </v-col>
    </v-footer>
  </v-app>
</template>