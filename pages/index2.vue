<template>
  <div>
    <h1>Favorite Food</h1>
    <div>
      <p>Welcome,</p>
      <form @submit.prevent="submitForm">
        <label for="favoriteFood">Favorite Food:</label>
        <v-text-field
          id="favoriteFood"
          v-model="favoriteFood"
          required
          class="white--text"
        ></v-text-field>
        <v-btn type="submit">Submit</v-btn>
      </form>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  data() {
    return {
      favoriteFood: '',
    }
  },
  methods: {
    /**
     * フォームを送信する
     */
    async submitForm() {
      const dateTime = new Date().toISOString()
      const userEmail = 'sample@sample.com'
      const userName = 'sample name'

      try {
        await this.writeToSheet(
          dateTime,
          userEmail,
          userName,
          this.favoriteFood
        )
        this.$router.push('/success')
      } catch (error) {
        console.error('Failed to write to sheet:', error)
      }
    },
    /**
     *
     * @param {*} dateTime
     * @param {*} userEmail
     * @param {*} userName
     * @param {*} favoriteFood
     */
    async writeToSheet(
      dateTime: string,
      userEmail: string,
      userName: string,
      favoriteFood: string
    ) {
      await $fetch('/api/sheets', {
        method: 'POST',
        body: { values: [dateTime, userEmail, userName, favoriteFood] },
      })
    },
  },
})
</script>
