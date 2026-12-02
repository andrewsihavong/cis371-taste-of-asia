<template>
  <section class="login-page">
    <div class="login-box">
      <h1>Welcome to Taste of Asia</h1>

      <div v-if="!currentUser">
        <p>Log in or create an account.</p>

        <v-text-field v-model="email" label="Email" type="email" />

        <v-text-field v-model="password" label="Password" type="password" />

        <div class="login-buttons">
          <v-btn color="#002419" @click="login"> Login </v-btn>

          <v-btn color="#d4af67" @click="register"> Register </v-btn>
        </div>
      </div>

      <div v-else>
        <p>Logged in as {{ currentUser }}</p>

        <v-btn color="#002419" @click="logout"> Logout </v-btn>
      </div>

      <p>{{ message }}</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onUnmounted } from "vue";
import { auth } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";

const email = ref("");
const password = ref("");
const message = ref("");
const currentUser = ref("");

// Register a new account
function register() {
  createUserWithEmailAndPassword(auth, email.value, password.value)
    .then(() => {
      message.value = "Account created successfully.";
      password.value = "";
    })
    .catch((error) => {
      message.value = error.message;
    });
}

// Login to an existing account
function login() {
  signInWithEmailAndPassword(auth, email.value, password.value)
    .then(() => {
      message.value = "Logged in successfully.";
      password.value = "";
    })
    .catch((error) => {
      message.value = error.message;
    });
}

// Logout
function logout() {
  signOut(auth)
    .then(() => {
      message.value = "Logged out successfully.";
    })
    .catch((error) => {
      message.value = error.message;
    });
}

// Check whether a user is logged in
const unsubscribe = onAuthStateChanged(auth, (user) => {
  if (user) {
    currentUser.value = user.email || "";
  } else {
    currentUser.value = "";
  }
});

onUnmounted(unsubscribe);
</script>

<style scoped>
.login-page {
  background-color: #f5efe4;
  min-height: 500px;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px 20px;
}

.login-box {
  background-color: white;
  width: 100%;
  max-width: 450px;
  padding: 30px;
  border: 1px solid #d4af67;
  text-align: center;
}

.login-box h1 {
  color: #002419;
  font-size: 38px;
}

.login-box p {
  margin: 20px 0;
}

.login-buttons {
  display: flex;
  justify-content: center;
  gap: 15px;
}
</style>
