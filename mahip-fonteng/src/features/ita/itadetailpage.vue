<template>
  <div class="ita-display-page-container">
    <h1 class="page-title">หัวข้อ ITA: {{ topicTitle || "กำลังโหลด..." }}</h1>

    <div v-if="isLoading" class="loading-message">กำลังโหลดข้อมูลหัวข้อ...</div>

    <div v-else-if="errorMessage" class="error-container">
      <p class="error-message">{{ errorMessage }}</p>
      <button @click="fetchITATopicData" class="retry-button">ลองใหม่</button>
    </div>

    <div v-else class="display-section">
      <div class="content-display" v-html="topicContent"></div>
    </div>

    <div class="back-button-wrapper">
      <button @click="goBack" class="back-button">
        <i class="fas fa-arrow-left"></i> ย้อนกลับ
      </button>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import axios from "axios";
import { MaHIP_API_BASE_URL } from "../../common/Constants";

export default {
  name: "ITATopicDisplayPage",
  setup() {
    const route = useRoute();
    const router = useRouter();
    const topicId = ref(route.params.id);
    const itaYear = ref(route.params.year);

    const topicTitle = ref("");
    const topicContent = ref("");
    const isLoading = ref(true);
    const errorMessage = ref("");

    const fetchITATopicData = async () => {
      isLoading.value = true;
      errorMessage.value = "";
      try {
        const response = await axios.get(
          `${MaHIP_API_BASE_URL}/api/ita-topics/${itaYear.value}/${topicId.value}`
        );
        topicTitle.value = response.data.title;
        topicContent.value = response.data.content || "ไม่มีเนื้อหา";
      } catch (error) {
        console.error("Error fetching ITA topic:", error);
        errorMessage.value =
          "ไม่สามารถดึงข้อมูลหัวข้อ ITA ได้: " +
          (error.response?.data?.message || error.message);
      } finally {
        isLoading.value = false;
      }
    };

    const goBack = () => {
      router.go(-1);
    };

    onMounted(() => {
      fetchITATopicData();
    });

    return {
      topicTitle,
      topicContent,
      isLoading,
      errorMessage,
      fetchITATopicData,
      goBack,
    };
  },
};
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Prompt:wght@400;700&display=swap");

.ita-display-page-container {
  padding: 2rem;
  font-family: "Prompt", sans-serif;
  background-color: #f0f2f5;
  min-height: 100vh;
}

.page-title {
  color: #1d4ed8;
  font-size: 2.5rem;
  margin-bottom: 2rem;
  text-align: center;
}

.loading-message,
.error-container {
  text-align: center;
  padding: 2rem;
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  color: #333;
}

.error-container .error-message {
  color: #ef4444;
  font-weight: bold;
}

.retry-button {
  background-color: #2563eb;
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-weight: bold;
  margin-top: 1rem;
  transition: background-color 0.2s;
}

.retry-button:hover {
  background-color: #1d4ed8;
}

.display-section {
  background-color: #ffffff;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.content-display {
  line-height: 1.6;
  color: #333;
  /* Add any additional styling for displayed content here */
}

.back-button-wrapper {
  margin-top: 2rem;
  text-align: center;
}

.back-button {
  background-color: #6b7280;
  color: white;
  padding: 10px 15px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-weight: bold;
  transition: background-color 0.2s ease;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.back-button:hover {
  background-color: #4b5563;
}
</style>
