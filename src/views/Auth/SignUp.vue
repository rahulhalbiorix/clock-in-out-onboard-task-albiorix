<template>
  <div class="signup-container" style="width: 100vw">
    <v-card class="signup-card" max-width="420" elevation="4">
      <v-card-title class="text-h5 text-center">Create an Account</v-card-title>

      <v-card-text class="text-center subtitle">
        Join us today! Please fill in the information below.
      </v-card-text>

      <v-form ref="form" class="form-fields" lazy-validation>
        <v-card-text>
          <v-text-field
            label="First Name"
            clearable
            :rules="[required]"
            v-model="firstName"
            prepend-inner-icon="mdi-account"
          />
          <v-text-field
            label="Last Name"
            clearable
            :rules="[required]"
            v-model="lastName"
            prepend-inner-icon="mdi-account"
          />
          <v-text-field
            label="Email"
            clearable
            :rules="[required, validEmail]"
            v-model="email"
            prepend-inner-icon="mdi-email-outline"
          />
          <v-text-field
            label="Password"
            type="password"
            clearable
            :rules="[required, validPassword]"
            v-model="password"
            prepend-inner-icon="mdi-lock-outline"
          />

          <v-btn color="primary" size="large" variant="elevated" block class="mt-4" @click="signup">
            Sign Up
          </v-btn>
        </v-card-text>

        <v-card-text class="text-center mt-2">
          <span>Already have an account?</span>
          <v-btn variant="text" color="primary" @click="router.push({ name: 'Login' })">
            Login
          </v-btn>
        </v-card-text>
      </v-form>
    </v-card>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import router from '@/router'

const firstName = ref('')
const lastName = ref('')
const email = ref('')
const password = ref('')
const form = ref()

const required = (value: string) => !!value || 'This field is required'
const validEmail = (value: string) => /.+@.+\..+/.test(value) || 'E-mail must be valid'
const validPassword = (value: string) =>
  (value && value.length >= 6) || 'Password must be at least 6 characters long'

async function signup() {
  const isValid = await form.value.validate()
  if (!isValid.valid) {
    alert('Please fill all the fields')
    return
  }

  const userData = {
    firstName: firstName.value,
    lastName: lastName.value,
    email: email.value,
    password: password.value,
  }

  try {
    const response = await fetch('https://shopping-cart-backend-iae5.onrender.com/auth/sign-up', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    })

    if (response.ok) {
      alert(`Welcome ${firstName.value} ${lastName.value}, you have successfully signed up!`)
      router.push({ name: 'Login' })
    } else {
      alert('Signup failed. Please try again.')
    }
  } catch (error) {
    console.error('Signup error:', error)
    alert('An error occurred during signup. Please try again later.')
  }
}
</script>

<style scoped>
.signup-container {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background: linear-gradient(to right, #e0eafc, #cfdef3);
  padding: 1rem;
}

.signup-card {
  background-color: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(4px);
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  width: 100%;
}

.subtitle {
  font-size: 0.95rem;
  color: #555;
  margin-top: -0.5rem;
}

.form-fields {
  margin-top: 1rem;
}
</style>
