<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
    <div class="max-w-2xl mx-auto">
      <!-- Header -->
      <header class="text-center mb-8">
        <h1 class="text-4xl font-bold text-gray-800 mb-2">
          📝 {{ title }}
        </h1>
        <p class="text-gray-600">Part 2: Component-Based App</p>
      </header>

      <!-- Main Card -->
      <div class="bg-white rounded-lg shadow-xl p-6">
        <!-- Todo Form Component -->
        <TodoForm @add-todo="addTodo" />

        <!-- Todo List Component -->
        <TodoList
          :todos="todos"
          @toggle="toggleTodo"
          @edit="editTodo"
          @delete="deleteTodo"
        />

        <!-- Stats -->
        <div
          v-if="todos.length > 0"
          class="mt-6 pt-4 border-t border-gray-200 text-center text-sm text-gray-600"
        >
          <p>
            <span class="font-semibold">Total:</span> {{ todos.length }} |
            <span class="font-semibold">Active:</span> {{ activeTodos }} |
            <span class="font-semibold">Completed:</span> {{ completedTodos }}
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

<script setup>
import { ref, computed } from 'vue'
import TodoForm from './components/TodoForm.vue'
import TodoList from './components/TodoList.vue'

const title = 'Todo App'

// State: Array to store all todos
const todos = ref([])

// Counter for generating unique IDs
let nextId = 1

// Computed properties for stats
const activeTodos = computed(() => todos.value.filter(t => !t.completed).length)
const completedTodos = computed(() => todos.value.filter(t => t.completed).length)

// Add a new todo to the list
function addTodo(text) {
  todos.value.push({
    id: nextId++,
    text: text,
    completed: false
  })
}

// Toggle the completed status of a todo
function toggleTodo(id) {
  const todo = todos.value.find(t => t.id === id)
  if (todo) {
    todo.completed = !todo.completed
  }
}

// Edit a todo's text
function editTodo(id, text) {
  const todo = todos.value.find(t => t.id === id)
  if (todo) {
    todo.text = text
  }
}

// Delete a todo from the list
function deleteTodo(id) {
  todos.value = todos.value.filter(t => t.id !== id)
}
</script>
