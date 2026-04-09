<template>
  <div class="space-y-2">
    <!-- Empty State -->
    <p
      v-if="todoStore.todos.length === 0"
      class="text-center text-gray-400 py-12 italic"
    >
      No todos yet. Add one above!
    </p>

    <!-- Todo Items -->
    <TodoItem
      v-for="todo in todoStore.todos"
      :key="todo.id"
      :todo="todo"
    />
  </div>
</template>

<script setup lang="ts">
import TodoItem from './TodoItem.vue'
import { useTodoStore } from '../stores/useTodoStore'

const todoStore = useTodoStore()
</script>
