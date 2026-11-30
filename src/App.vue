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
    <footer>
      <div class="footer-logo">
        <img :src="logo" alt="Taste of Asia" />
      </div>

      <div>
        <h3>Visit Us</h3>
        <p>520 Butternut Dr</p>
        <p>Holland, MI 49424</p>
        <p>(616) 796-3286</p>
      </div>

      <div>
        <h3>Hours</h3>
        <p>Monday - Sunday</p>
        <p>11:00 AM - 8:00 PM</p>
      </div>

      <div>
        <h3>Explore</h3>
        <router-link to="/">Home</router-link>
        <router-link to="/menu">Menu</router-link>
        <router-link to="/reservations">Reservations</router-link>
      </div>
    </footer>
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
footer {
  background-color: #002419;
  color: #f5efe4;
  border-top: 2px solid #d4af67;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-evenly;
  align-items: center;
  gap: 40px;
  padding: 50px 5%;
}

.footer-logo img {
  width: 200px;
}

footer h3 {
  font-size: 30px;
  font-weight: 500;
  color: #d4af67;
  margin-bottom: 15px;
}

footer p {
  margin-bottom: 8px;
  font-size: 14px;
}

footer a {
  display: block;
  color: #f5efe4;
  text-decoration: none;
  margin-bottom: 8px;
  font-size: 14px;
}

footer a:hover {
  color: #d4af67;
}
@media (max-width: 768px) {
  header {
    flex-direction: column;
  }

  footer {
    flex-direction: column;
    text-align: center;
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
