<template>
  <div
    class="flex items-center gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
    :class="{ 'opacity-60': todo.completed }"
  >
    <!-- Display Mode -->
    <template v-if="!isEditing">
      <!-- Checkbox -->
      <input
        type="checkbox"
        :checked="todo.completed"
        @change="todoStore.toggleTodo(todo.id)"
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
          @click="startEdit"
          class="px-4 py-2 bg-yellow-500 text-white text-sm font-medium rounded-md hover:bg-yellow-600 transition-colors"
        >
          Edit
        </button>
        <button
          @click="todoStore.deleteTodo(todo.id)"
          class="px-4 py-2 bg-red-500 text-white text-sm font-medium rounded-md hover:bg-red-600 transition-colors"
        >
          Delete
        </button>
      </div>
    </template>

    <!-- Edit Mode -->
    <template v-else>
      <input
        v-model="editText"
        @keyup.enter="saveEdit"
        @keyup.esc="cancelEdit"
        type="text"
        class="flex-1 px-4 py-2 border-2 border-blue-500 rounded-lg focus:outline-none"
        autofocus
      />
      <div class="flex gap-2">
        <button
          @click="saveEdit"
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
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useTodoStore } from '../stores/useTodoStore'

const props = defineProps({
  todo: {
    type: Object,
    required: true
  }
})

const todoStore = useTodoStore()

const isEditing = ref(false)
const editText = ref('')

function startEdit() {
  isEditing.value = true
  editText.value = props.todo.text
}

function saveEdit() {
  if (editText.value.trim() !== '') {
    todoStore.editTodo(props.todo.id, editText.value)
  }
  cancelEdit()
}

function cancelEdit() {
  isEditing.value = false
  editText.value = ''
}
</script>
