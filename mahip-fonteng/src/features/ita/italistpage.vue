<template>
  <div class="ita-details-container">
    <header class="ita-details-header">
      <router-link to="/ITA-HOME" class="back-link">&laquo; ย้อนกลับ</router-link>
      <h1>หัวข้อการประเมิน ITA ปี {{ itaYear }}</h1>
      <p>รายการหัวข้อทั้งหมดสำหรับการประเมินประจำปี {{ itaYear }}</p>
    </header>

    <!-- Container for the list of topic cards -->
    <section class="topic-list">
      <div v-if="topics.length > 0" class="topics-flex">
        <!-- Loop through the topics and display each one as a card -->
        <div v-for="topic in topics" :key="topic.id" class="topic-card">
          <h2 class="topic-title">{{ topic.title }}</h2>
          <div class="topic-meta">
            <p><strong>แก้ไขล่าสุด:</strong> {{ formatDateTime(topic.updated_at) }}</p>
            <p><strong>ผู้แก้ไข:</strong> {{ topic.last_editor }}</p>
          </div>
          <div class="topic-actions">
            <!-- แก้ไขให้ใช้ <router-link> แทนปุ่ม -->
            <router-link :to="{ name: 'ita-detail', params: { year: itaYear, id: topic.id } }" class="edit-button">
              รายละเอียดทั้งหมด &raquo;
            </router-link>
          </div>
        </div>
      </div>
      <div v-else class="no-data">
        <p>ไม่พบข้อมูลหัวข้อการประเมินสำหรับปีนี้</p>
      </div>
    </section>
  </div>
</template>

<script>
import { useRoute } from 'vue-router';
import { ref, onMounted } from 'vue';
import { MaHIP_API_BASE_URL } from '../../common/Constants';


export default {
  name: 'ITADetailsPage',
  components: {},
  setup() {
    const route = useRoute();
    const itaYear = ref(route.params.year);
    const topics = ref([]);

    const fetchTopics = async () => {
      try {
        // แก้ไข URL ของ API เพื่อให้เรียกข้อมูลได้อย่างถูกต้อง
        const response = await fetch(`${MaHIP_API_BASE_URL}/api/ita-topics/${itaYear.value}`);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        topics.value = data;
        console.log('Fetched topics:', topics.value);
      } catch (error) {
        console.error('Failed to fetch topics:', error);
      }
    };

    const formatDateTime = (datetimeString) => {
      if (!datetimeString) return '-';
      const date = new Date(datetimeString);
      const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      };
      return date.toLocaleDateString('th-TH', options);
    };

    // ลบฟังก์ชัน viewTopic() ออก เพราะไม่จำเป็นต้องใช้ router.push() แล้ว
    
    onMounted(() => {
      fetchTopics();
    });

    return {
      itaYear,
      topics,
      formatDateTime,
    };
  }
};
</script>

<style scoped>
.ita-details-container {
  font-family: 'Prompt', sans-serif;
  padding: 0;
  background-color: #f8f9fa;
  min-height: 100vh;
  margin-top: 2rem;
}

.ita-details-header {
  text-align: left;
  margin-bottom: 2rem;
  padding: 2rem;
  border-bottom: 2px solid #e9ecef;
  position: relative;
}

.ita-details-header h1 {
  font-size: 2.5rem;
  color: #007bff;
  margin-top: 0.5rem;
  margin-bottom: 0.5rem;
}

.ita-details-header p {
  font-size: 1.1rem;
  color: #6c757d;
  margin-bottom: 0;
}

.back-link {
  position: absolute;
  top: 2rem;
  right: 2rem;
  color: #007bff;
  text-decoration: none;
  font-weight: bold;
  transition: all 0.2s ease-in-out;
}

.back-link:hover {
  text-decoration: underline;
  transform: translateX(-5px);
}

.topic-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 0 2rem 2rem 2rem;
}

/* Updated styles for full-width cards */
.topics-flex {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.topic-card {
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1);
  padding: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  text-align: left;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  width: 96%;
}

.topic-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
}

.topic-title {
  color: #343a40;
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 1rem;
}

.topic-meta {
  font-size: 0.9rem;
  color: #6c757d;
  line-height: 1.5;
  margin-bottom: 1.5rem;
}

.topic-meta strong {
  color: #495057;
}

.topic-actions {
  display: flex;
  justify-content: flex-end;
}

.edit-button {
  background-color: #007bff;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.edit-button:hover {
  background-color: #0056b3;
}

.no-data {
    text-align: center;
    font-size: 1.2rem;
    color: #888;
    margin-top: 5rem;
}
</style>
