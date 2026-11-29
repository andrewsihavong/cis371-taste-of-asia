<template>
  <v-app>
    <v-app-bar>
      <v-app-bar-title>Taste of Asia</v-app-bar-title>
      <v-btn to="/">Home</v-btn>
      <v-btn to="/menu">Menu</v-btn>
      <v-btn to="/favorites">Favorites</v-btn>
      <v-btn to="/reservations">Reservations</v-btn>
      <v-btn to="/login">Login</v-btn>
    </v-app-bar>

    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>