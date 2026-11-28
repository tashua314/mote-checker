<template>
  <v-app>
    <v-app-bar>
      <v-toolbar-title>
        <NuxtLink to="/" style="color: black; text-decoration: none">
          Mote-Checker
        </NuxtLink>
      </v-toolbar-title>
      <v-spacer />
      <v-btn
        icon
        href="https://twitter.com/tashua314"
        target="_blank"
        rel="noopener"
      >
        <v-icon>mdi-twitter</v-icon>
      </v-btn>
    </v-app-bar>
    <v-main>
      <v-container>
        <slot />
      </v-container>
    </v-main>
    <v-footer>
      <div class="d-flex w-100 justify-center">
        <span
          >恋愛研究会 TechGuide LLC.&copy; {{ new Date().getFullYear() }}</span
        >
      </div>
    </v-footer>
  </v-app>
</template>

<style>
body {
  background: linear-gradient(135deg, #f5f7fa 0%, #f36ae5 100%);
}
header {
  font-style: italic;
  font-family: 'Roboto', sans-serif;
  font-weight: bold;
}
</style>
