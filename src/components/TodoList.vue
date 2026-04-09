<template>
  <div class="space-y-2">
    <!-- Empty State -->
    <p
      v-if="todos.length === 0"
      class="text-center text-gray-400 py-12 italic"
    >
      No todos yet. Add one above!
    </p>

    <!-- Todo Items -->
    <TodoItem
      v-for="todo in todos"
      :key="todo.id"
      :todo="todo"
      @toggle="emit('toggle', $event)"
      @edit="(id, text) => emit('edit', id, text)"
      @delete="emit('delete', $event)"
    />
  </div>
</template>

<script setup>
import TodoItem from './TodoItem.vue'

defineProps({
  todos: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['toggle', 'edit', 'delete'])
</script>
