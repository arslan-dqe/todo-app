import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useTodoStore = defineStore('todos', () => {
  // State
  const todos = ref<{ id: number; text: string; completed: boolean }[]>([])
  let nextId = 1

  // Getters
  const activeTodos = computed(() => todos.value.filter(t => !t.completed).length)
  const completedTodos = computed(() => todos.value.filter(t => t.completed).length)

  // Actions
  function addTodo(text: string) {
    if (text.trim() === '') return

    todos.value.push({
      id: nextId++,
      text: text,
      completed: false
    })
  }

  function toggleTodo(id: number) {
    const todo = todos.value.find(t => t.id === id)
    if (todo) {
      todo.completed = !todo.completed
    }
  }

  function editTodo(id: number, text: string) {
    const todo = todos.value.find(t => t.id === id)
    if (todo && text.trim() !== '') {
      todo.text = text
    }
  }

  function deleteTodo(id: number) {
    todos.value = todos.value.filter(t => t.id !== id)
  }

  return {
    todos,
    activeTodos,
    completedTodos,
    addTodo,
    toggleTodo,
    editTodo,
    deleteTodo
  }
})
