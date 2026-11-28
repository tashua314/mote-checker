<template>
  <div>
    <h1>Login</h1>
    <p v-if="$route.query.error === 'google'" role="alert">
      Googleログインを完了できませんでした。もう一度お試しください。
    </p>
    <v-btn href="/api/google-login">Login with Google</v-btn>
  </div>
</template>
