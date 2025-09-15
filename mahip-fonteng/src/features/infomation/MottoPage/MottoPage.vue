<template>
  <div class="motto-page-container">
    <ManagementPolicy />
    <MaeaiFightValues />
    <HospitalMission />
   
  </div>
</template>

<script>
import ManagementPolicy from './components/ManagementPolicy.vue';
import MaeaiFightValues from './components/MaeaiFightValues.vue';
import HospitalMission from './components/HospitalMission.vue';

export default {
  name: 'MottoPage', 
  components: {
    ManagementPolicy,
    MaeaiFightValues,
    HospitalMission
  },
};
</script>

<style scoped>
.motto-page-container {
  width: 100%;
  overflow-x: hidden;
}
</style>