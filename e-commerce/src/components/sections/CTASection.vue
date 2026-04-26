<template>
  <section class="cta">
    <div class="cta-image-wrap">
      <img src="/images/cta-bg.jpg" alt="" class="cta-image" aria-hidden="true" />
      <div class="cta-overlay" />
    </div>

    <div class="cta-content">
      <h2 class="cta-title">50% off your first order</h2>
      <p class="cta-sub">For new members only · Limited time offer · Email input</p>

      <form class="cta-form" @submit.prevent="handleSubmit" novalidate>
        <input
          v-model="email"
          type="email"
          placeholder="Your email address"
          class="cta-input"
          aria-label="Email address"
          data-gtm="cta_email_input"
          required
        />
        <button
          type="submit"
          class="cta-btn"
          data-gtm="cta_claim_order"
        >
          Claims order
        </button>
      </form>

      <p v-if="submitted" class="cta-success">
        You're in! Check your inbox for your discount code.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const email = ref('')
const submitted = ref(false)

function handleSubmit() {
  if (!email.value) return
  submitted.value = true
  email.value = ''
}
</script>

<style scoped>
.cta {
  position: relative;
  min-height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cta-image-wrap {
  position: absolute;
  inset: 0;
}

.cta-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cta-overlay {
  position: absolute;
  inset: 0;
  background: rgba(44,44,39,0.55);
}

.cta-content {
  position: relative;
  z-index: 1;
  text-align: center;
  padding: var(--space-10) var(--space-6);
  max-width: 560px;
}

.cta-title {
  font-family: var(--font-heading);
  font-size: clamp(32px, 5vw, 52px);
  font-weight: 700;
  letter-spacing: var(--letter-spacing-heading);
  color: var(--color-surface);
  margin-bottom: var(--space-3);
}

.cta-sub {
  font-size: 13px;
  color: rgba(255,255,255,0.75);
  letter-spacing: var(--letter-spacing-label);
  margin-bottom: var(--space-6);
}

.cta-form {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
}

.cta-input {
  width: 100%;
  padding: var(--space-3) var(--space-5);
  border: 1px solid rgba(255,255,255,0.4);
  border-radius: var(--rounded-sm);
  background: rgba(255,255,255,0.12);
  color: var(--color-surface);
  font-family: var(--font-body);
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
}

.cta-input::placeholder {
  color: rgba(255,255,255,0.5);
}

.cta-input:focus {
  border-color: rgba(255,255,255,0.8);
}

.cta-btn {
  width: 100%;
  padding: var(--space-3) var(--space-6);
  background-color: var(--color-surface);
  color: var(--color-primary);
  border: none;
  border-radius: var(--rounded-sm);
  font-family: var(--font-body);
  font-size: 13px;
  letter-spacing: var(--letter-spacing-label);
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}

.cta-btn:hover {
  background-color: var(--color-bg);
}

.cta-success {
  margin-top: var(--space-4);
  font-size: 13px;
  color: var(--color-accent);
}
</style>
