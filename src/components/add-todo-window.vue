<template>
    <div class="bg-light shadow-lg rounded border position-absolute p-3 mt-5 w-75">
        <h2 class = 'text-center'>New Task</h2>
        <div class="input text-secondary mb-3 mt-3">
            <h6>task name</h6>
            <input v-model = "taskName" type="text" class="form-control" aria-label="Sizing example input" aria-describedby="inputGroup-sizing-default">
        </div>

        <div class="input text-secondary input-group-sm mb-3">
            <h6>task description</h6>
            <input v-model = "taskDescription" type="text" class="form-control" aria-label="Sizing example input" aria-describedby="inputGroup-sizing-sm">
        </div>
        <h5 class = "text-secondary">Priority</h5>
        <div class = 'd-flex text-light justify-content-between w-100'>
            <div v-for = "(priority, index) in priorities" 
            :key="index" 
            style = "width:33%; height:1.75rem;"
            :style = "`background: ` + priority.bgColor"
            class = "rounded" 
            @click.prevent = "changePriority(index)"
            :class = "{'selectedPriority': activePriority == index}"></div>
        </div>
        <div class = 'd-flex mt-4 justify-content-around'>
            <button :disabled = "isTaskValid" @click.prevent = "confirmNewTodo()" type="button" class="btn px-3 btn-outline-primary">Done</button>
            <button @click.prevent = "toggleTodoWin()" type="button" class="btn px-3 btn-outline-danger">Cancel</button>
        </div>
    </div>

</template>

<script>

export default {
    props: ["addTodo", "toggleTodoWin", "activePriority", "priorities", "changePriority"],

    computed: {
        isTaskValid(){
            return !this.taskName || !this.taskDescription
        }
    },

    data: function(){
        return {
            taskName: '',
            taskDescription: '',
        }
    },

    methods: {
        confirmNewTodo(){
            if (!this.taskName || !this.taskDescription){
                alert("please fill all the fields")
                return;
            }

            let todo = {
                name: this.taskName, 
                description: this.taskDescription, 
                finished: false, 
                priority: this.priorities[this.activePriority],
                activePriority: this.activePriority
            };

            this.addTodo(todo);
        }
    }
}
</script>

<style scoped>
    h5, h6{
        margin-bottom:4px;
    }

    .selectedPriority{
        transition:all .4s;
        border:solid 1px black;
        transform:scale(1.08);
        box-shadow: 2px 2px 1px black;
    }
</style>
