<template>
  <section class="hero">
    <h1>Taste of Asia</h1>
    <p>Authentic Thai, Lao & Vietnamese Cuisine</p>

    <div class="hero-buttons">
      <v-btn color="#d4af67" to="/menu">View Menu</v-btn>
      <v-btn variant="outlined" to="/reservations"> Reserve a Table </v-btn>
    </div>
  </section>

  <section class="story">
    <div class="story-image">
      <img src="../assets/photos/lina.jpg" alt="Lina Vongkaysone" />
    </div>

    <div class="story-text">
      <h2>Our Story</h2>
      <h3>From our family to yours.</h3>

      <p>
        Taste of Asia started with a dream, a love for food, and a little taste
        of home.
      </p>

      <p>
        Our owner, Lina Vongkaysone, was born in Chicago and moved to Laos
        around the age of 10. Adjusting to a new way of life wasn't always easy,
        but she quickly fell in love with the bold, spicy, sour and sweet
        flavors of Laos.
      </p>

      <blockquote>
        "What I loved most about the food in Laos was that every bite had
        something different to offer. The flavors were bold, and nothing was
        ever boring."
        <span>— Lina Vongkaysone</span>
      </blockquote>

      <p>
        At 25, Lina returned to the United States as a single mother with a
        dream of opening her own restaurant and sharing the recipes she grew to
        love. Through years of hard work and determination, that dream became
        Taste of Asia.
      </p>

      <p>
        For about a decade at our current location, Taste of Asia has welcomed
        our community with the flavors of Thailand, Laos and Vietnam.
      </p>

      <blockquote>
        "I've always wanted to share the food that brought me comfort, hoping it
        could bring that same warmth and happiness to others and make them feel
        a little closer to home."
        <span>— Lina Vongkaysone</span>
      </blockquote>

      <p>
        Whether it's your first visit or you've been coming here for years,
        there's always a place for you at our table.
      </p>

      <p>
        <strong>Welcome to Taste of Asia.</strong>
      </p>
    </div>
  </section>

  <section class="featured">
    <h2>Featured</h2>
    <p>A little taste of home.</p>

    <div class="dishes">
      <div class="dish">
        <img
          class="dish-image"
          src="../assets/photos/pad-thai.jpg"
          alt="Pad Thai"
        />
        <h3>Pad Thai</h3>
      </div>

      <div class="dish">
        <img
          class="dish-image"
          src="../assets/photos/issan-pad-ga-pow.jpg"
          alt="Issan Pad Ga Pow"
        />
        <h3>Issan Pad Ga Pow</h3>
      </div>

      <div class="dish">
        <img class="dish-image" src="../assets/photos/pho.jpg" alt="Pho" />
        <h3>Pho</h3>
      </div>
    </div>

    <v-btn color="#d4af67" to="/menu">Explore Our Menu</v-btn>
  </section>

  <section class="reserve">
    <h2>There's a Place for You at Our Table</h2>

    <p>
      Whether you're celebrating a special occasion or simply enjoying a meal
      with loved ones, we look forward to welcoming you.
    </p>

    <v-btn color="#002419" to="/reservations">Reserve a Table</v-btn>
  </section>
</template>

<style scoped>
.hero {
  background-color: #002419;
  background-image:
    linear-gradient(rgba(0, 25, 18, 0.65), rgba(0, 25, 18, 0.65)),
    url("../assets/photos/hero.jpg");
  background-size: cover;
  background-position: center;
  color: #f5efe4;
  min-height: 600px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 30px;
}

.hero h1 {
  font-family: "Cormorant Garamond", serif;
  font-size: 80px;
  font-weight: normal;
  color: #d4af67;
}

.hero p {
  font-size: 20px;
  margin: 15px 0 25px;
}

.hero-buttons {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 15px;
}

.story {
  background-color: #f5efe4;
  display: flex;
  align-items: center;
  gap: 40px;
  padding: 60px 8%;
}

.story-image {
  flex: 1;
  min-width: 0;
  display: flex;
  justify-content: center;
  align-items: center;
}

.story-image img {
  width: 100%;
  max-width: 350px;
  height: auto;
  display: block;
  border: 2px solid #d4af67;
}

.story-text {
  flex: 1;
  color: #222222;
}

.story-text h2 {
  font-family: "Cormorant Garamond", serif;
  font-size: 40px;
  color: #002419;
}

.story-text h3 {
  margin-bottom: 20px;
}

.story-text p {
  margin-bottom: 15px;
  line-height: 1.7;
}

blockquote {
  border-left: 3px solid #d4af67;
  padding-left: 20px;
  margin: 25px 0;
  font-family: "Cormorant Garamond", serif;
  font-size: 22px;
  font-weight: 500;
  font-style: italic;
  color: #002419;
  line-height: 1.5;
}

blockquote span {
  display: block;
  margin-top: 10px;
  font-family: "Poppins", sans-serif;
  font-size: 13px;
  font-weight: 400;
  font-style: normal;
}

.featured {
  background-color: #002419;
  color: #f5efe4;
  text-align: center;
  padding: 60px 8%;
}

.featured h2 {
  font-size: 45px;
  color: #d4af67;
}

.dishes {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 30px;
  margin: 40px 0;
}

.dish {
  flex: 1;
  min-width: 220px;
  max-width: 350px;
}

.dish-image {
  width: 100%;
  height: 280px;
  object-fit: cover;
  display: block;
}

.dish h3 {
  font-size: 30px;
  font-weight: 500;
  margin-top: 15px;
  color: #d4af67;
}

.reserve {
  background-color: #f5efe4;
  color: #002419;
  text-align: center;
  padding: 80px 8%;
}

.reserve h2 {
  font-size: 45px;
  font-weight: 500;
}

.reserve p {
  max-width: 600px;
  margin: 20px auto 30px;
  line-height: 1.7;
}

@media (max-width: 768px) {
  .story {
    flex-direction: column;
  }

  .story-image {
    width: 100%;
  }

  .hero h1 {
    font-size: 48px;
  }
}
</style>
