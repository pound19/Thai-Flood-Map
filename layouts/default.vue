<template>
<v-app>
  <v-app-bar app color="primary" dark>
    <v-app-bar-title>FloodTech</v-app-bar-title>
    <v-spacer/>
    <v-btn variant="text" to="/">Home</v-btn>
    <v-btn variant="text" to="/map">Map</v-btn>
  </v-app-bar>
  <v-main><v-container><slot/></v-container></v-main>
</v-app>
</template>