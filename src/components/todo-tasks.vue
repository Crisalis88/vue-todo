<template>
    <div class = 'd-flex mt-4 shadow-lg rounded p-4 todos-block'>
        <div class = 'd-flex w-100 mt-2 gap-2 flex-column todo'>
            <div v-for = "(todo, index) in todos" :key = "index">
                <div class="form-check">
                    <input v-show = "!todoWindow" @click = "todo.finished = !todo.finished" class="task-checkbox form-check-input" type="checkbox" value="" :id="index">
                    <label class="w-100 form-check-label" :for="index">
                        <div class = 'd-flex justify-content-between'>
                            <div>
                                <h4>{{ todo.name }}</h4>
                                <p class = 'text-secondary'>{{ todo.description }}</p>
                            </div>
                            <div class = 'd-flex align-items-center'>
                                <div 
                                :style = "`background: ${todo.priority.bgColor}`" 
                                class = 'me-2 rounded' 
                                style = "height:0.5rem; width:1.75rem;"
                                @click.prevent = "changePriority(todo)"></div>
                                <img @click = "removeTodo(index)" width="40" height="40" src="https://img.icons8.com/3d-fluency/50/trash-bin.png" alt="trash-bin"/>
                            </div>
                        </div>
                    </label>
                </div>
            </div>
            <CatAwardPage :todos = 'todos'></CatAwardPage>
        </div>
    </div>
</template>

<script>
    import CatAwardPage from "./cat-award-page.vue";

    export default {
        components: {
            CatAwardPage
        },

        props: ["todos", 'todoWindow', "removeTodo", "priorities"],

        methods: {
            changePriority(todo){
                if (todo.activePriority < 2){
                    todo.activePriority += 1;
                }else{
                    todo.activePriority = 0;
                }
                todo.priority = this.priorities[todo.activePriority]
            },
        }
    }
</script>

<style scoped>
    h4, p{
        margin:0;
    }

    .todos-block{
        min-height:60vh;
    }
    
    .todo{
        line-height:10%;
    }

    .todo p{
        line-height:100%;
    }

    .task-checkbox{
        position:relative;
        top:2px;
    }
</style>