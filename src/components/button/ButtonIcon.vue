<script lang="ts" setup>
</script >

<template>
  <button class="button">
    <span class="button-label"><slot/></span>
    <span class="button-icon"><slot name="button-icon"/></span>
  </button>
</template>

<style scoped>
.button{
  display: flex;
  align-items: center;
  justify-content: center;
  width: 111px;
  height: 39px;
  cursor: pointer;
  border-radius: 10px;
  background: #253334;
}

.button:hover {
  background-color: #202728;
}

.button-label {
  font-size: 15px;
  font-weight: 500;
  line-height: 18px; /* 120% */
  color: #FFF;
}

.button-icon {
  display: flex;
  align-items: center;
  margin-left: 11px;
}

</style>
