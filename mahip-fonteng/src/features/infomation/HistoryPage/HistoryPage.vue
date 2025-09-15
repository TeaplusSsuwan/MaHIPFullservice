<template>
  <div class="history-page-container">
    <AboutUsSection />

    <HospitalHistory />    
  </div>
</template>

<script>
import HospitalHistory from './components/HospitalHistory.vue'; 
import AboutUsSection from './components/AboutUsSection.vue'; 

export default {
  name: 'HistoryPage', 
  components: {
    HospitalHistory,
    AboutUsSection,
  },
};
</script>

<style scoped>
.history-page-container {
  width: 100%;
  overflow-x: hidden;
}

.additional-content-section {
  padding: 50px 20px;
  background-color: #f0f0f0;
  text-align: center;
  margin-top: 40px;
}
</style>