<template>
  <div class="flex gap-2 mb-6">
    <input
      v-model="newTodoText"
      @keyup.enter="handleAdd"
      type="text"
      placeholder="What needs to be done?"
      class="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
    />
    <button
      @click="handleAdd"
      class="px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors shadow-md hover:shadow-lg"
    >
      Add
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useTodoStore } from '../stores/useTodoStore'

const todoStore = useTodoStore()
const newTodoText = ref('')

function handleAdd() {
  todoStore.addTodo(newTodoText.value)
  newTodoText.value = ''
}
</script>
