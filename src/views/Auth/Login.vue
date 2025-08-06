<template>
  <div class="login-container" style="width: 100vw">
    <v-card class="login-card" max-width="400" elevation="4">
      <v-card-title class="text-h5 text-center">Login</v-card-title>

      <v-card-text class="text-center">
        <p class="subtitle">Welcome back! Please login to your account.</p>
      </v-card-text>

      <v-form ref="loginform" class="form-fields" lazy-validation>
        <v-card-text>
          <v-text-field
            label="Email"
            clearable
            v-model="email"
            :rules="[required, validEmail]"
            prepend-inner-icon="mdi-email-outline"
          />

          <v-text-field
            label="Password"
            clearable
            type="password"
            v-model="password"
            :rules="[required, validPassword]"
            prepend-inner-icon="mdi-lock-outline"
          />

          <v-btn color="primary" size="large" block class="mt-4" @click="login"> Login </v-btn>
        </v-card-text>
      </v-form>

      <v-card-text class="text-center mt-2">
        <span>Don't have an account?</span>
        <v-btn variant="text" color="primary" @click="goToSignUp">Sign Up</v-btn>
      </v-card-text>
    </v-card>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import router from '@/router'
import { useUserAuthStore } from '@/stores/userAuth'

const store = useUserAuthStore()

const email = ref('')
const password = ref('')
const loginform = ref()

const required = (value: string) => !!value || 'This field is required'
const validEmail = (value: string) => /.+@.+\..+/.test(value) || 'E-mail must be valid'
const validPassword = (value: string) =>
  (value && value.length >= 6) || 'Password must be at least 6 characters long'

async function login() {
  const isValid = await loginform.value.validate()

  if (!isValid.valid) {
    alert('Please fill all the fields correctly')
    return
  }

  try {
    const userLoginData = {
      email: email.value,
      password: password.value,
    }

    const response = await fetch('https://web-clockin-clockout.onrender.com/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userLoginData),
    })

    const responseData = await response.json()

    if (!responseData.success) {
      alert('sorry data is not valid please try again with valid data....')
      return
    }

    localStorage.setItem('token', responseData.data.token)

    store.userLogged = true

    router.push({ name: 'home' })
  } catch (error) {
    console.log('we are geeting error in login', error)
  }
}

function goToSignUp() {
  router.push({ name: 'SignUp' })
}
</script>

<style scoped>
.login-container {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background: linear-gradient(to right, #f0f2f5, #c9d6ff);
  padding: 1rem;
  width: 100vw;
}

.login-card {
  background-color: #fff;
  backdrop-filter: blur(5px);
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.1);
  padding: 2rem;
  border-radius: 12px;
  width: 100%;
}

.subtitle {
  font-size: 0.95rem;
  color: #666;
  margin: 0;
}

.form-fields {
  margin-top: 0.5rem;
}
</style>
