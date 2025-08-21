<template>
    <div class = " d-flex justify-content-end shadow-sm">
        <div @click.prevent = "toggleTodoWin()" class = 'shadow-sm addButton rounded text-light'>+</div>
    </div>
</template>

<script>
export default {
    props: ["toggleTodoWin"],

}
</script>

<style scoped>
    .addButton{
        text-align:center;
        line-height:3.25rem;
        height:4rem;
        width:4rem;
        font-size:3.25rem;
        background: #3429ff;
        background: linear-gradient(90deg, rgba(52, 41, 255, 0.9) 0%, rgba(61, 61, 255, 0.88) 35%, rgba(0, 176, 212, 0.86) 100%);
        text-shadow: 1px 1px 2px black;
        transition: all, .1s
    }

    .addButton:active{
        transform:scale(1.06);
    }
</style>