<template>
  <div class="info-card">
    <h2>ITA {{ year }}</h2>
    <p>state : {{ updateInfo }}</p>
    <router-link :to="linkPath" class="link">รายละเอียดทั้งหมด &raquo;</router-link>
  </div>
</template>

<script>
export default {
  name: 'ITACard',
  props: {
    year: {
      type: String,
      required: true
    },
    updateInfo: {
      type: String,
      required: true
    },
    linkPath: {
      // แก้ไขให้รองรับได้ทั้ง String และ Object
      type: [String, Object],
      required: true
    }
  }
};
</script>

<style scoped>
/* CSS for the info card */
.info-card {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  padding: 30px;
  width: 100%;
  max-width: 350px;
  text-align: left;
  transition: transform 0.3s ease;
}

.info-card:hover {
  transform: translateY(-5px);
}

.info-card h2 {
  color: #007bff;
  font-size: 1.8em;
  margin-bottom: 15px;
}

.info-card p {
  font-size: 1.1em;
  line-height: 1.6;
  margin-bottom: 20px;
}

.link {
  color: #007bff;
  text-decoration: none;
  font-weight: bold;
}

.link:hover {
  text-decoration: underline;
}
</style>
