<template>
  <div style="max-width: 600px; margin: 40px auto; font-family: sans-serif">
    <h1>Messages</h1>

    <form @submit.prevent="addMessage" style="margin-bottom: 24px">
      <input v-model="text" placeholder="Type a message..." style="padding: 8px; width: 70%" />
      <button type="submit" style="padding: 8px 16px; margin-left: 8px">Send</button>
    </form>

    <ul>
      <li v-for="msg in messages" :key="msg.id">{{ msg.text }}</li>
    </ul>
  </div>
</template>

<script setup lang="ts">
const config = useRuntimeConfig();
const apiBase = config.public.apiBase;

const messages = ref<{ id: number; text: string }[]>([]);
const text = ref("");

const { data } = await useFetch<{ id: number; text: string }[]>(`${apiBase}/api/messages`);
if (data.value) messages.value = data.value;

async function addMessage() {
  if (!text.value.trim()) return;
  const msg = await $fetch<{ id: number; text: string }>(`${apiBase}/api/messages`, {
    method: "POST",
    body: { text: text.value },
  });
  messages.value.push(msg);
  text.value = "";
}
</script>
