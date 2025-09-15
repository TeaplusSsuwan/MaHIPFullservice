<template>
  <div class="home">
    <header class="hero-section">
      <h1> MaHIP : TIA </h1>
      <p>รายงานการวิเคราะห์ผลการประเมินคุณธรรมและความโปร่งใสของหน่วยงานภาครัฐ</p>
    </header>

    <section class="info-sections">
      <ITAYearCard
        v-for="yearData in itaYears"
        :key="yearData.year"
        :year="yearData.year"
        :updateInfo="yearData.update_info"
        :linkPath="{ name: 'ItaList', params: { year: yearData.year } }"
      />
    </section>
  </div>
</template>

<script>
// Import the ITACard component
import ITAYearCard from './components/ITAyearCard.vue';
import { MaHIP_API_BASE_URL } from '../../common/Constants';

export default {
  name: 'ITAPortalPage',
  components: {
    ITAYearCard,
  },
  data() {
    return {
      itaYears: [], // Array to hold ITA year data from the backend
      currentYear: new Date().getFullYear(),
      // Removed: showAddYearModal: false,
      // Removed: statusMessage: '',
    };
  },
  mounted() {
    // Fetch ITA year data from the backend when the component is mounted
    this.fetchItaYears();
  },
  methods: {
    /**
     * Fetches ITA year data from the backend API.
     */
    async fetchItaYears() {
      try {
        const response = await fetch(`${MaHIP_API_BASE_URL}/api/ita-years`);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        // The data from the backend has `update_info` which maps to `updateInfo` prop
        this.itaYears = data;
        console.log('Fetched ITA years:', this.itaYears);
      } catch (error) {
        console.error('Failed to fetch ITA years:', error);
        this.itaYears = []; // Reset to empty array on failure
      }
    },
    // Removed the handleYearAdded() method
  }
};
</script>

<style scoped>
/* CSS that only affects this component */
@import url('https://fonts.googleapis.com/css2?family=Prompt:wght@400;700&display=swap');

.home {
  font-family: 'Prompt', sans-serif; /* Recommended font for Thai language */
  text-align: left;
  color: #2c3e50;
  padding: 20px;
  background-color: #f8f9fa;
}

.hero-section {
  background-color: #007bff;
  color: white;
  padding: 60px 20px;
  border-radius: 8px;
  margin-bottom: 40px;
  text-align: left;
}

.hero-section h1 {
  font-size: 2.8em;
  margin-bottom: 10px;
}

.hero-section p {
  font-size: 1.2em;
  margin-bottom: 30px;
  opacity: 0.9;
}

.info-sections {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  gap: 30px;
  margin-bottom: 40px;
}

/* Removed CSS for the circular button, status message, and their responsive adjustments */
/*
.top-actions { ... }
.add-button { ... }
.add-button:hover { ... }
.status-message { ... }
@media (max-width: 768px) { ... }
*/

/* Responsive adjustments for the remaining elements */
@media (max-width: 768px) {
  .hero-section h1 {
    font-size: 2em;
  }
  .info-sections {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
