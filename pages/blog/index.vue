<template>
  <v-container>
    <v-row>
      <v-col v-for="post in posts" :key="post._path" cols="12" md="4">
        <v-card :to="post._path">
          <v-card-title>{{ post.title }}</v-card-title>
          <v-card-text>{{ post.description }}</v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
const { data: posts } = await useAsyncData('posts', () => queryContent('/blog').find())
</script>
