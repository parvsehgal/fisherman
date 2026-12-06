
<script>
  import {auth} from '../router'
  export default{
    //state
    data(){
      return{
        client:auth.client,
        clientHooks:null,
        availableEvents:null
      }
    },
    //methods
    methods:{
      checkValues(){
        console.log(this.client)
        console.log(this.clientHooks)
        console.log(this.availableEvents)
      },
      async getData(){
        try {
          const res = await fetch("http://localhost:3000/dashboard/getClientHooks",{
            credentials:"include"
          })
          const data = await res.json()
          return data;
        } catch (error) {
          console.log(err)
        }
      }
    },
    //lifecycle of component
    async mounted(){
      //getData()
      const clientData = await this.getData()
      this.availableEvents = clientData.data.eventsArr
      this.clientHooks= clientData.data.clientHooksArr
      //this.clientHooks = [{id:1},{id:2},{id:3}]
      console.log(clientData.data) 
    }
}

</script>

<template>
  <div class="page">
    <h1 v-if="client">Welcome {{ client.username }}</h1>

    <div class="hooks-card">
      <h2>Registered Webhooks</h2>

      <p v-if="!clientHooks" class="muted">Loading...</p>
      <p v-else-if="!clientHooks.length" class="muted">No webhooks yet.</p>

      <div v-for="(item, index) in clientHooks" :key="item.id" class="hook-row">
        <span class="hook-index">{{ index + 1 }}.</span>
        <span class="hook-url">{{ item.webhookUrl }}</span>

        <label class="switch">
          <input type="checkbox" v-model="item.enabled" />
          <span class="slider"></span>
        </label>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page {
  padding: 24px;
}

.hooks-card {
  background: #fff;
  border-radius: 10px;
  padding: 20px 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  max-width: 720px;
}

.hooks-card h2 {
  margin: 0 0 12px;
  font-size: 1.1rem;
}

.muted {
  color: #888;
}

.hook-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid #eee;
}

.hook-row:last-child {
  border-bottom: none;
}

.hook-index {
  color: #888;
  width: 24px;
}

.hook-url {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: monospace;
}

/* toggle switch */
.switch {
  position: relative;
  display: inline-block;
  width: 46px;
  height: 26px;
  flex-shrink: 0;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  inset: 0;
  background: #ccc;
  border-radius: 26px;
  transition: background 0.2s;
  cursor: pointer;
}

.slider::before {
  content: '';
  position: absolute;
  height: 20px;
  width: 20px;
  left: 3px;
  top: 3px;
  background: #fff;
  border-radius: 50%;
  transition: transform 0.2s;
}

.switch input:checked + .slider {
  background: #42b883;
}

.switch input:checked + .slider::before {
  transform: translateX(20px);
}
</style>
