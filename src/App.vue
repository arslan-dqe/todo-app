<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
    <div class="max-w-2xl mx-auto">
      <!-- Header -->
      <header class="text-center mb-8">
        <h1 class="text-4xl font-bold text-gray-800 mb-2">
          📝 {{ title }}
        </h1>
        <p class="text-gray-600">Part 3: State Management with Pinia</p>
      </header>

      <!-- Main Card -->
      <div class="bg-white rounded-lg shadow-xl p-6">
        <!-- Todo Form Component -->
        <TodoForm />

        <!-- Todo List Component -->
        <TodoList />

        <!-- Stats -->
        <div
          v-if="todoStore.todos.length > 0"
          class="mt-6 pt-4 border-t border-gray-200 text-center text-sm text-gray-600"
        >
          <p>
            <span class="font-semibold">Total:</span> {{ todoStore.todos.length }} |
            <span class="font-semibold">Active:</span> {{ todoStore.activeTodos }} |
            <span class="font-semibold">Completed:</span> {{ todoStore.completedTodos }}
          </p>
        </div>
      </div>

      <!-- Footer Info -->
      <div class="mt-6 text-center text-sm text-gray-600">
        <p>Press <kbd class="px-2 py-1 bg-white rounded border border-gray-300">Enter</kbd> to add/save • <kbd class="px-2 py-1 bg-white rounded border border-gray-300">Esc</kbd> to cancel edit</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import TodoForm from './components/TodoForm.vue'
import TodoList from './components/TodoList.vue'
import { useTodoStore } from './stores/useTodoStore'

const title = 'Todo App'
const todoStore = useTodoStore()
</script>
