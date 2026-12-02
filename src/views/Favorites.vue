<template>
  <section class="favorites-page">
    <h1>Your Favorites</h1>
    <p class="subtitle">A taste so good, you'll want to save it for later.</p>

    <div v-if="!userId" class="notice">
      <p>Please log in to view your favorite dishes.</p>
      <v-btn color="#002419" to="/login">Login</v-btn>
    </div>

    <div v-else>
      <p class="notice">{{ message }}</p>

      <div v-if="favorites.length === 0 && !message" class="notice">
        <p>You haven't saved any dishes yet.</p>
        <v-btn color="#002419" to="/menu">Explore Our Menu</v-btn>
      </div>

      <div v-for="item in favorites" :key="item.id" class="favorite-item">
        <div class="item-heading">
          <h2>{{ item.name }}</h2>
          <div class="gold-line"></div>
          <span>${{ item.price.toFixed(2) }}</span>
        </div>

        <p>{{ item.description }}</p>

        <v-btn
          variant="outlined"
          color="#002419"
          size="small"
          class="remove-button"
          @click="removeFavorite(item.id)"
        >
          Remove from Favorites
        </v-btn>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onUnmounted } from "vue";
import {
  collection,
  getDocs,
  getDoc,
  query,
  where,
  doc,
  deleteDoc,
} from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { db, auth } from "../firebase";

interface FavoriteItem {
  id: string;
  name: string;
  price: number;
  description: string;
}

const favorites = ref<FavoriteItem[]>([]);
const userId = ref("");
const message = ref("");

// Retrieve the current user's favorite dishes
async function loadFavorites() {
  const currentUserId = userId.value;
  favorites.value = [];
  message.value = "Loading favorites...";

  try {
    const favoriteQuery = query(
      collection(db, "favorites"),
      where("userId", "==", currentUserId),
    );

    const snapshot = await getDocs(favoriteQuery);

    const savedItems: FavoriteItem[] = [];

    for (const favorite of snapshot.docs) {
      const data = favorite.data();

      const menuItem = await getDoc(doc(db, "menuItems", data.menuItemId));

      if (menuItem.exists()) {
        const item = menuItem.data();

        savedItems.push({
          id: favorite.id,
          name: item.name,
          price: item.price,
          description: item.description,
        });
      }
    }

    if (userId.value === currentUserId) {
      favorites.value = savedItems;
      message.value = "";
    }
  } catch (error) {
    if (userId.value === currentUserId) {
      message.value = "Unable to load favorites.";
    }

    console.log(error);
  }
}

// Remove a saved dish
function removeFavorite(favoriteId: string) {
  deleteDoc(doc(db, "favorites", favoriteId))
    .then(() => {
      favorites.value = favorites.value.filter(
        (item) => item.id !== favoriteId,
      );

      message.value = "";
    })
    .catch((error) => {
      message.value = "Unable to remove favorite.";
      console.log(error);
    });
}

// Check which user is logged in
const unsubscribe = onAuthStateChanged(auth, (user) => {
  favorites.value = [];
  message.value = "";

  if (user) {
    userId.value = user.uid;
    loadFavorites();
  } else {
    userId.value = "";
  }
});

onUnmounted(unsubscribe);
</script>

<style scoped>
.favorites-page {
  background-color: #f5efe4;
  color: #002419;
  min-height: 500px;
  padding: 60px 8%;
}

.favorites-page h1 {
  font-size: 60px;
  font-weight: 500;
  text-align: center;
}

.subtitle {
  text-align: center;
  margin-bottom: 40px;
}

.notice {
  text-align: center;
  margin-bottom: 25px;
}

.notice p {
  margin-bottom: 20px;
}

.favorite-item {
  max-width: 850px;
  margin: 0 auto 30px;
}

.item-heading {
  display: flex;
  align-items: center;
  gap: 15px;
}

.item-heading h2 {
  font-size: 30px;
  font-weight: 500;
}

.gold-line {
  flex: 1;
  height: 1px;
  background-color: #d4af67;
}

.item-heading span {
  font-family: "Cormorant Garamond", serif;
  font-size: 25px;
}

.favorite-item p {
  font-size: 14px;
  color: #222222;
  margin-top: 5px;
}

.remove-button {
  margin-top: 10px;
}
</style>
