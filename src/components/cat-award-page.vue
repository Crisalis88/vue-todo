<template>
    <div>
        <div
            v-if = "isAllTodosFinished && !closeCat" class = "mt-4 bg-light p-1 py-3 rounded d-flex flex-column align-items-center justify-content-center">
            <img @click = "selectCat = !selectCat" :class = "{'selectedCat': selectCat}" class = 'rounded cat' :src = "cat" />
            <button @click.prevent = "closeCat = !closeCat" type="button" class="btn px-3 mt-3 btn-outline-danger">Yay!</button>
        </div>
    </div>
</template>

<script>
export default {
    props: ['todos'],

    computed: {
        isAllTodosFinished(){
            if (this.todos.length == 0){
                return false;
            }

            for (let todo of this.todos){
                if (!todo.finished){
                    return false;
                }
            }

            this.closeCat = false;
            return true;
        }
    },

    created(){
        this.getCat();
    },

    data:function(){
        return {
            cat: '',
            catAPI: "https://api.thecatapi.com/v1/images/search?api_key=live_OlSGtfS8BQN3nqtdpyNRoYzaQuZCkqXFls5kEklvyMR4DvoaSqxa74iI8eHZDZVs",
            selectCat: true,
            closeCat: false,
        }
    },

    methods: {
         async getCat(){
            let res = await fetch(this.catAPI);
            let data = await res.json();

            this.cat = data[0].url;
        },
    }
}
</script>

<style scoped>
    .cat{
        display:block;
        max-width:250px;
        max-height:250px;
    }

    .selectedCat{
        animation-name:catAnim;
        animation-duration:1.2s;
    }

    @keyframes catAnim{
        0%{
            transform:none;
            box-shadow: none;
        }

        50%{
            transform:scale(1.14) rotate(10deg);
        }
        
        100%{
            transform:none;
        }
    }
</style>