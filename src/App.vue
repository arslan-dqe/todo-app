<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
    <div class="max-w-2xl mx-auto">
      <!-- Header -->
      <header class="text-center mb-8">
        <h1 class="text-4xl font-bold text-gray-800 mb-2">
          📝 {{ title }}
        </h1>
        <p class="text-gray-600">Part 1: Basic Single-File App</p>
      </header>

      <!-- Main Card -->
      <div class="bg-white rounded-lg shadow-xl p-6">
        <!-- Add Todo Form -->
        <div class="flex gap-2 mb-6">
          <input
            v-model="newTodoText"
            @keyup.enter="addTodo"
            type="text"
            placeholder="What needs to be done?"
            class="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
          />
          <button
            @click="addTodo"
            class="px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors shadow-md hover:shadow-lg"
          >
            Add
          </button>
        </div>

        <!-- Todo List -->
        <div class="space-y-2">
          <!-- Empty State -->
          <p
            v-if="todos.length === 0"
            class="text-center text-gray-400 py-12 italic"
          >
            No todos yet. Add one above!
          </p>

          <!-- Todo Items -->
          <div
            v-for="todo in todos"
            :key="todo.id"
            class="flex items-center gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            :class="{ 'opacity-60': todo.completed }"
          >
            <!-- Display Mode -->
            <template v-if="editingId !== todo.id">
              <!-- Checkbox -->
              <input
                type="checkbox"
                :checked="todo.completed"
                @change="toggleTodo(todo.id)"
                class="w-5 h-5 text-blue-500 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
              />

              <!-- Todo Text -->
              <span
                class="flex-1 text-gray-800"
                :class="{ 'line-through text-gray-400': todo.completed }"
              >
                {{ todo.text }}
              </span>

              <!-- Action Buttons -->
              <div class="flex gap-2">
                <button
                  @click="startEdit(todo)"
                  class="px-4 py-2 bg-yellow-500 text-white text-sm font-medium rounded-md hover:bg-yellow-600 transition-colors"
                >
                  Edit
                </button>
                <button
                  @click="deleteTodo(todo.id)"
                  class="px-4 py-2 bg-red-500 text-white text-sm font-medium rounded-md hover:bg-red-600 transition-colors"
                >
                  Delete
                </button>
              </div>
            </template>

            <!-- Edit Mode -->
            <template v-else>
              <input
                v-model="editingText"
                @keyup.enter="saveEdit(todo.id)"
                @keyup.esc="cancelEdit"
                type="text"
                class="flex-1 px-4 py-2 border-2 border-blue-500 rounded-lg focus:outline-none"
                autofocus
              />
              <div class="flex gap-2">
                <button
                  @click="saveEdit(todo.id)"
                  class="px-4 py-2 bg-green-500 text-white text-sm font-medium rounded-md hover:bg-green-600 transition-colors"
                >
                  Save
                </button>
                <button
                  @click="cancelEdit"
                  class="px-4 py-2 bg-gray-500 text-white text-sm font-medium rounded-md hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </template>
          </div>
        </div>

        <!-- Stats -->
        <div
          v-if="todos.length > 0"
          class="mt-6 pt-4 border-t border-gray-200 text-center text-sm text-gray-600"
        >
          <p>
            <span class="font-semibold">Total:</span> {{ todos.length }} |
            <span class="font-semibold">Active:</span> {{ todos.filter(t => !t.completed).length }} |
            <span class="font-semibold">Completed:</span> {{ todos.filter(t => t.completed).length }}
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
import { ref } from 'vue'

// State: Array to store all todos
const todos = ref([])

const title = 'Todo App'

// State: Input field value for new todo
const newTodoText = ref('')

// State: Editing mode
const editingId = ref(null)
const editingText = ref('')

// Counter for generating unique IDs
let nextId = 1

/**
 * Add a new todo to the list
 */
function addTodo() {
  if (newTodoText.value.trim() === '') return

  todos.value.push({
    id: nextId++,
    text: newTodoText.value,
    completed: false
  })

  // Clear input field
  newTodoText.value = ''
}

/**
 * Toggle the completed status of a todo
 */
function toggleTodo(id) {
  const todo = todos.value.find(t => t.id === id)
  if (todo) {
    todo.completed = !todo.completed
  }
}

/**
 * Start editing a todo
 */
function startEdit(todo) {
  editingId.value = todo.id
  editingText.value = todo.text
}

/**
 * Save the edited todo
 */
function saveEdit(id) {
  const todo = todos.value.find(t => t.id === id)
  if (todo && editingText.value.trim() !== '') {
    todo.text = editingText.value
  }
  cancelEdit()
}

/**
 * Cancel editing
 */
function cancelEdit() {
  editingId.value = null
  editingText.value = ''
}

/**
 * Delete a todo from the list
 */
function deleteTodo(id) {
  todos.value = todos.value.filter(t => t.id !== id)
}
</script>
