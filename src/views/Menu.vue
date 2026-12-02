<template>
  <section class="menu-page">
    <h1>Our Menu</h1>
    <p class="subtitle">Authentic Thai, Lao & Vietnamese Cuisine</p>

    <p v-if="!userId" class="login-notice">
      <router-link to="/login">Log in</router-link>
      to save your favorite dishes.
    </p>

    <p>{{ message }}</p>

    <section
      v-for="category in categories"
      :key="category"
      class="menu-category"
    >
      <h2>{{ category }}</h2>

      <p class="category-description">
        {{ categoryDescriptions[category] }}
      </p>

      <div
        v-for="item in itemsInCategory(category)"
        :key="item.id"
        class="menu-item"
      >
        <div class="item-heading">
          <h3>{{ item.name }}</h3>
          <div class="gold-line"></div>
          <span>${{ item.price.toFixed(2) }}</span>
        </div>

        <p>{{ item.description }}</p>

        <v-btn
          v-if="userId"
          variant="outlined"
          color="#002419"
          size="small"
          class="favorite-button"
          :disabled="saving"
          @click="saveFavorite(item.id)"
        >
          Save to Favorites
        </v-btn>

        <p v-if="favoriteItemId === item.id">
          {{ favoriteMessage }}
        </p>
      </div>
    </section>
  </section>
</template>

<script setup lang="ts">
import { ref, onUnmounted } from "vue";
import { collection, getDocs, doc, setDoc } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { db, auth } from "../firebase";

interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
}

const menuItems = ref<MenuItem[]>([]);
const message = ref("Loading menu...");
const userId = ref("");
const favoriteMessage = ref("");
const favoriteItemId = ref("");
const saving = ref(false);

const categories = [
  "Appetizers",
  "Salads",
  "Soups",
  "Noodles",
  "Pho",
  "Lao Specialties",
  "Stir Fry",
  "Fried Rice",
  "Fried Noodles",
  "Curries",
  "House Specials",
  "Vegan/Gluten Free",
  "Desserts",
  "Drinks",
];

const proteinChoices =
  "Choice of chicken, beef, vegetables or tofu. Shrimp +$3, seafood +$5.";

const categoryDescriptions: Record<string, string> = {
  Appetizers: "A delicious beginning to your meal.",
  Salads: "Fresh ingredients and bold Southeast Asian flavors.",
  Soups: "Served with jasmine rice. " + proteinChoices,
  Noodles: "Comforting specialty noodle dishes.",
  Pho: "Traditional Vietnamese noodle soups.",
  "Lao Specialties": "A trip to Laos for your taste buds.",
  "Stir Fry": proteinChoices + " Vegan and gluten-free options available.",
  "Fried Rice": proteinChoices + " Vegan and gluten-free options available.",
  "Fried Noodles": proteinChoices + " Vegan and gluten-free options available.",
  Curries: proteinChoices + " Vegan and gluten-free options available.",
  "House Specials": "Served with jasmine rice.",
  "Vegan/Gluten Free":
    "Extra tofu or vegetables +$2. Please ask about dietary requirements.",
  Desserts: "A little sweetness to finish your meal.",
  Drinks: "Something refreshing to complement your meal.",
};

// Retrieve menu items from Firestore
function loadMenu() {
  getDocs(collection(db, "menuItems"))
    .then((snapshot) => {
      snapshot.forEach((doc) => {
        const data = doc.data();

        menuItems.value.push({
          id: doc.id,
          name: data.name,
          price: data.price,
          category: data.category,
          description: data.description,
        });
      });

      message.value = "";
    })
    .catch((error) => {
      message.value = "Unable to load menu.";
      console.log(error);
    });
}

// Return dishes belonging to a category
function itemsInCategory(category: string) {
  return menuItems.value.filter((item) => item.category === category);
}

// Check whether the user is logged in
const unsubscribe = onAuthStateChanged(auth, (user) => {
  if (user) {
    userId.value = user.uid;
  } else {
    userId.value = "";
  }

  favoriteMessage.value = "";
  favoriteItemId.value = "";
});

// Save a dish to the user's favorites
function saveFavorite(menuItemId: string) {
  if (!userId.value) {
    return;
  }

  saving.value = true;
  favoriteItemId.value = menuItemId;
  favoriteMessage.value = "Saving...";

  const favoriteId = userId.value + "_" + menuItemId;

  setDoc(doc(db, "favorites", favoriteId), {
    userId: userId.value,
    menuItemId: menuItemId,
  })
    .then(() => {
      favoriteMessage.value = "Saved to favorites!";
      saving.value = false;
    })
    .catch((error) => {
      favoriteMessage.value = "Unable to save favorite.";
      saving.value = false;
      console.log(error);
    });
}

onUnmounted(unsubscribe);

loadMenu();
</script>

<style scoped>
.menu-page {
  background-color: #f5efe4;
  color: #002419;
  padding: 60px 8%;
}

.menu-page h1 {
  font-size: 60px;
  font-weight: 500;
  text-align: center;
}

.subtitle {
  text-align: center;
  margin-bottom: 50px;
}

.login-notice {
  text-align: center;
  margin-bottom: 30px;
}

.login-notice a {
  color: #002419;
  font-weight: 600;
}

.menu-category {
  max-width: 850px;
  margin: 0 auto 60px;
}

.menu-category h2 {
  font-size: 40px;
  font-weight: 500;
  text-align: center;
  margin-bottom: 10px;
}

.category-description {
  text-align: center;
  font-size: 14px;
  font-style: italic;
  margin-bottom: 35px;
}

.menu-item {
  margin-bottom: 25px;
}

.item-heading {
  display: flex;
  align-items: center;
  gap: 15px;
}

.item-heading h3 {
  font-size: 27px;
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

.menu-item p {
  color: #222222;
  font-size: 14px;
  margin-top: 5px;
}

.favorite-button {
  margin-top: 10px;
}
</style>
