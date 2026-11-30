<template>
  <v-app>
    <header>
      <router-link to="/">
        <img :src="logo" alt="Taste of Asia" />
      </router-link>
      <nav>
        <v-btn variant="text" to="/">Home</v-btn>
        <v-btn variant="text" to="/menu">Menu</v-btn>
        <v-btn variant="text" to="/favorites">Favorites</v-btn>
        <v-btn variant="text" to="/reservations">Reservations</v-btn>
        <v-btn variant="text" to="/login">Login</v-btn>
      </nav>
    </header>
    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import logo from "./assets/logo.png";
</script>
<style scoped>
header {
  background-color: #002419;
  border-bottom: 2px solid #d4af67;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 5%;
}

header img {
  width: 145px;
}
nav {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  color: #f5efe4;
}

nav .v-btn:hover {
  color: #d4af67;
}

@media (max-width: 768px) {
  header {
    flex-direction: column;
  }
}
</style>

<style>
.v-application {
  font-family: "Poppins", sans-serif;
}
h1,
h2,
h3,
h4 {
  font-family: "Cormorant Garamond", serif;
}
</style>
