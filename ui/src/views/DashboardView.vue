
<script>
  import {auth} from '../router'
  export default{
    data(){
      return{
        client:auth.client
      }
    },
}

</script>

<template>
  <div>
    <h1 v-if='client'>welcome {{client.username}}</h1>
  </div>
</template>

<style>
</style>
