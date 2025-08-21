<template>
  <div class = "py-3 container">
      <Addtodo :toggle-todo-win = "toggleTodoWin"></Addtodo>
      <div class = "d-flex justify-content-center">
        <addTodoWindow v-if = "todoWindow" :add-todo = 'addTodo' :toggle-todo-win = "toggleTodoWin" :active-priority = "activePriority" :priorities = "priorities" :change-priority = "changePriority"></addTodoWindow> 
      </div>
      <TodoTasks :priorities = "priorities" :remove-todo = "removeTodo" :todo-window = "todoWindow" :todos = "todos"></TodoTasks>

  </div>
</template>

<script>
// вскройся пж
import Addtodo from "./components/add-todo.vue";
import TodoTasks from "./components/todo-tasks.vue";
import addTodoWindow from "./components/add-todo-window.vue";

export default {
  components: {
    Addtodo,
    TodoTasks,
    addTodoWindow
  },

  data: function(){
    return {
      todos: [],
      todoWindow: false,
      activePriority:0,
      priorities:[
          {bgColor: '#5CB338', importance: 'green'},
          {bgColor: '#ECE852', importance: 'yellow'},
          {bgColor: '#FB4141', importance: 'red'},
      ],
    }
  },

  methods: {
    toggleTodoWin(){
      this.todoWindow = !this.todoWindow;
    },

    addTodo(todo){
      this.todos.push(todo);
      this.todoWindow = false;
    },

    removeTodo(index){
      this.todos[index].toRemove = true;
      this.todos = this.todos.filter((todo) => !todo.toRemove);
    },

    changePriority(index){
      this.activePriority = index;
    }
  }
}
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Lexend:wght@100..900&display=swap');
  .container{
    min-height:100vh;
    background:#EDEDED;
    font-family:"Lexend";
  }
</style>