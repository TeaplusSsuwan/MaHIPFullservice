<template>
  <div class="mission-container">
    <h2 class="mission-title">พันธกิจโรงพยาบาลแม่อาย</h2>
    <ol class="mission-list">
      <li class="mission-item">
        มุ่งมั่นพัฒนาระบบบริการสุขภาพทุกกลุ่มผู้รับบริการให้มีมาตรฐาน
      </li>
      <li class="mission-item">
        ส่งเสริมและสนับสนุนการมีส่วนร่วมของภาคีเครือข่ายในการสร้างเสริม
        สุขภาพและมุ่งเน้นการเป็นส่วนหนึ่งของชุมชน
      </li>
      <li class="mission-item">
        สนับสนุนปัจจัยพื้นฐานและเสริมสร้างวัฒนธรรมองค์กรที่เอื้อต่อความอยู่ดีมีสุขขององค์กร
      </li>
    </ol>
  </div>
</template>

<script>
export default {
  name: 'HospitalMission',
};
</script>

<style scoped>
/* แนะนำให้ใช้ฟอนต์ที่รองรับภาษาไทยได้ดีเช่น 'Sarabun' หรือ 'Kanit' */
@import url('https://fonts.googleapis.com/css2?family=Sarabun:wght@400;700&display=swap');

.mission-container {
  font-family: 'Sarabun', sans-serif;
  background-color: #ffffff;
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  max-width: 75%;
  margin: 2rem auto;
  border: 1px solid #e0e0e0;
}

.mission-title {
  text-align: center;
  font-size: 2rem;
  font-weight: 700;
  color: #2c3e50;
  margin-bottom: 1.5rem;
}

.mission-list {
  list-style-type: none; /* เอาเลขข้อเริ่มต้นออก */
  padding-left: 0;
}

.mission-item {
  display: flex;
  align-items: flex-start;
  font-size: 1.25rem;
  color: #34495e;
  line-height: 1.8;
  margin-bottom: 1rem;
}

/* สร้างเลขข้อขึ้นมาใหม่เพื่อให้ปรับแต่งได้ง่าย */
.mission-item::before {
  content: counter(list-item) ".";
  counter-increment: list-item;
  font-weight: 700;
  font-size: 1.25rem;
  margin-right: 1rem;
  color: #3498db;
  min-width: 20px; /* กำหนดความกว้างขั้นต่ำ */
}
</style>