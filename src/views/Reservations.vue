<template>
  <section class="reservations-page">
    <h1>Reservations</h1>
    <p class="subtitle">
      Good food, good company, and a table waiting for you.
    </p>

    <p class="demo-notice">
      This is a school project. Reservations are for demonstration only.
    </p>

    <div v-if="!userId" class="notice">
      <p>Please log in to make a reservation.</p>
      <v-btn color="#002419" to="/login">Login</v-btn>
    </div>

    <div v-else>
      <div class="reservation-form">
        <h2>{{ editingId ? "Edit Reservation" : "Request a Table" }}</h2>

        <form @submit.prevent="saveReservation">
          <v-text-field
            v-model="name"
            label="Reservation Name"
            placeholder="Enter a test name"
            required
          />

          <v-text-field v-model="date" label="Date" type="date" required />

          <v-text-field v-model="time" label="Time" type="time" required />

          <v-text-field
            v-model="guests"
            label="Number of Guests"
            type="number"
            min="1"
            required
          />

          <div class="form-buttons">
            <v-btn color="#002419" type="submit" :disabled="saving">
              {{ editingId ? "Save Changes" : "Make Reservation" }}
            </v-btn>

            <v-btn
              v-if="editingId"
              variant="outlined"
              color="#002419"
              :disabled="saving"
              @click="clearForm"
            >
              Cancel Edit
            </v-btn>
          </div>
        </form>

        <p class="message">{{ message }}</p>
      </div>

      <div class="reservation-list">
        <h2>Your Reservations</h2>

        <p v-if="loading">Loading reservations...</p>

        <p v-else-if="reservations.length === 0">
          You have no reservations yet.
        </p>

        <div
          v-for="reservation in reservations"
          :key="reservation.id"
          class="reservation-item"
        >
          <h3>{{ reservation.name }}</h3>

          <p>Date: {{ reservation.date }}</p>
          <p>Time: {{ reservation.time }}</p>
          <p>Guests: {{ reservation.guests }}</p>

          <div class="reservation-buttons">
            <v-btn
              color="#002419"
              variant="outlined"
              size="small"
              :disabled="saving"
              @click="editReservation(reservation)"
            >
              Edit
            </v-btn>

            <v-btn
              color="#002419"
              variant="outlined"
              size="small"
              :disabled="saving"
              @click="cancelReservation(reservation.id)"
            >
              Cancel Reservation
            </v-btn>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onUnmounted } from "vue";
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
} from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { db, auth } from "../firebase";

interface Reservation {
  id: string;
  name: string;
  date: string;
  time: string;
  guests: number;
}

const userId = ref("");
const name = ref("");
const date = ref("");
const time = ref("");
const guests = ref(2);
const message = ref("");
const editingId = ref("");
const saving = ref(false);
const loading = ref(false);

const reservations = ref<Reservation[]>([]);

async function loadReservations() {
  const currentUserId = userId.value;
  loading.value = true;

  try {
    const reservationQuery = query(
      collection(db, "reservations"),
      where("userId", "==", currentUserId),
    );

    const snapshot = await getDocs(reservationQuery);

    if (userId.value === currentUserId) {
      reservations.value = [];

      snapshot.forEach((doc) => {
        const data = doc.data();

        reservations.value.push({
          id: doc.id,
          name: data.name,
          date: data.date,
          time: data.time,
          guests: data.guests,
        });
      });
    }
  } catch (error) {
    if (userId.value === currentUserId) {
      message.value = "Unable to load reservations.";
    }

    console.log(error);
  } finally {
    if (userId.value === currentUserId) {
      loading.value = false;
    }
  }
}

async function saveReservation() {
  if (!userId.value) {
    return;
  }

  if (
    !name.value.trim() ||
    !date.value ||
    !time.value ||
    !Number.isInteger(Number(guests.value)) ||
    Number(guests.value) < 1
  ) {
    message.value = "Please complete all reservation details.";
    return;
  }

  const reservationDate = new Date(date.value + "T" + time.value);

  if (reservationDate <= new Date()) {
    message.value = "Please select a future date and time.";
    return;
  }

  const currentUserId = userId.value;
  const currentEditingId = editingId.value;
  saving.value = true;

  const reservation = {
    userId: currentUserId,
    name: name.value.trim(),
    date: date.value,
    time: time.value,
    guests: Number(guests.value),
  };

  try {
    if (currentEditingId) {
      await updateDoc(doc(db, "reservations", currentEditingId), reservation);
    } else {
      await addDoc(collection(db, "reservations"), reservation);
    }

    if (userId.value === currentUserId) {
      clearForm();

      if (currentEditingId) {
        message.value = "Reservation updated successfully.";
      } else {
        message.value = "Demo reservation created successfully.";
      }

      await loadReservations();
    }
  } catch (error) {
    if (userId.value === currentUserId) {
      message.value = "Unable to save reservation.";
    }

    console.log(error);
  } finally {
    if (userId.value === currentUserId) {
      saving.value = false;
    }
  }
}

function editReservation(reservation: Reservation) {
  editingId.value = reservation.id;
  name.value = reservation.name;
  date.value = reservation.date;
  time.value = reservation.time;
  guests.value = reservation.guests;
  message.value = "";

  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function cancelReservation(reservationId: string) {
  const currentUserId = userId.value;

  saving.value = true;

  try {
    await deleteDoc(doc(db, "reservations", reservationId));

    if (userId.value === currentUserId) {
      if (editingId.value === reservationId) {
        clearForm();
      }

      message.value = "Reservation cancelled.";
      await loadReservations();
    }
  } catch (error) {
    if (userId.value === currentUserId) {
      message.value = "Unable to cancel reservation.";
    }

    console.log(error);
  } finally {
    if (userId.value === currentUserId) {
      saving.value = false;
    }
  }
}

function clearForm() {
  name.value = "";
  date.value = "";
  time.value = "";
  guests.value = 2;
  editingId.value = "";
  message.value = "";
}

const unsubscribe = onAuthStateChanged(auth, (user) => {
  reservations.value = [];
  clearForm();
  saving.value = false;
  loading.value = false;

  if (user) {
    userId.value = user.uid;
    loadReservations();
  } else {
    userId.value = "";
  }
});

onUnmounted(unsubscribe);
</script>

<style scoped>
.reservations-page {
  background-color: #f5efe4;
  color: #002419;
  min-height: 500px;
  padding: 60px 8%;
}

.reservations-page h1 {
  font-size: 60px;
  font-weight: 500;
  text-align: center;
}

.subtitle {
  text-align: center;
  margin-bottom: 20px;
}

.demo-notice {
  text-align: center;
  font-size: 13px;
  margin-bottom: 40px;
}

.notice {
  text-align: center;
}

.notice p {
  margin-bottom: 20px;
}

.reservation-form {
  max-width: 500px;
  margin: 0 auto 50px;
  padding: 30px;
  background-color: white;
  border: 1px solid #d4af67;
}

.reservation-form h2 {
  font-size: 35px;
  text-align: center;
  margin-bottom: 25px;
}

.form-buttons {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
}

.message {
  text-align: center;
  margin-top: 20px;
}

.reservation-list {
  max-width: 700px;
  margin: auto;
}

.reservation-list h2 {
  text-align: center;
  font-size: 40px;
  font-weight: 500;
  margin-bottom: 25px;
}

.reservation-item {
  border-bottom: 1px solid #d4af67;
  padding: 20px 0;
}

.reservation-item h3 {
  font-size: 30px;
  font-weight: 500;
}

.reservation-item p {
  margin-top: 5px;
}

.reservation-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 15px;
}
</style>
