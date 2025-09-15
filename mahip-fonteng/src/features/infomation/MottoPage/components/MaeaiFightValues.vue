<template>
  <div class="maeai-fight-values">
    <h1>ค่านิยมหลัก: MAEAI FIGHT</h1>

    <div class="values-list">
      <div class="value-item">
        <div class="value-title">
          <span class="value-letter">M</span> - <span class="value-name">Management by fact</span>
        </div>
        <div class="value-description-container">
          <span class="value-description">การจัดการโดยใช้ข้อมูล/ข้อเท็จจริง</span>
        </div>
      </div>

      <div class="value-item">
        <div class="value-title">
          <span class="value-letter">A</span> - <span class="value-name">Active</span>
        </div>
        <div class="value-description-container">
          <span class="value-description">ไม่หยุดนิ่งกระตือรือร้น</span>
        </div>
      </div>

      <div class="value-item">
        <div class="value-title">
          <span class="value-letter">E</span> - <span class="value-name">Empowerment</span>
        </div>
        <div class="value-description-container">
          <span class="value-description">เสริมสร้างศักยภาพคน</span>
        </div>
      </div>

      <div class="value-item">
        <div class="value-title">
          <span class="value-letter">A</span> - <span class="value-name">Achievement</span>
        </div>
        <div class="value-description-container">
          <span class="value-description">มุ่งผลสัมฤทธิ์</span>
        </div>
      </div>

      <div class="value-item">
        <div class="value-title">
          <span class="value-letter">I</span> - <span class="value-name">Innovation</span>
        </div>
        <div class="value-description-container">
          <span class="value-description">ชอบคิดทำสิ่งใหม่</span>
        </div>
      </div>

      <div class="value-item">
        <div class="value-title">
          <span class="value-letter">F</span> - <span class="value-name">Focus on Customer</span>
        </div>
        <div class="value-description-container">
          <span class="value-description">ใส่ใจผู้รับบริการ</span>
        </div>
      </div>

      <div class="value-item">
        <div class="value-title">
          <span class="value-letter">I</span> - <span class="value-name">Improvement</span>
        </div>
        <div class="value-description-container">
          <span class="value-description">พัฒนางานอย่างต่อเนื่อง</span>
        </div>
      </div>

      <div class="value-item">
        <div class="value-title">
          <span class="value-letter">G</span> - <span class="value-name">Goal</span>
        </div>
        <div class="value-description-container">
          <span class="value-description">การทำงานอย่างมีเป้าหมาย</span>
        </div>
      </div>

      <div class="value-item">
        <div class="value-title">
          <span class="value-letter">H</span> - <span class="value-name">Humanize</span>
        </div>
        <div class="value-description-container">
          <span class="value-description">การบริการด้วยหัวใจความเป็นมนุษย์</span>
        </div>
      </div>

      <div class="value-item">
        <div class="value-title">
          <span class="value-letter">T</span> - <span class="value-name">Teamwork</span>
        </div>
        <div class="value-description-container">
          <span class="value-description">ฟังเฟื่องเรื่องทำงานเป็นทีม</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'MaeaiFightValues',
  // สามารถเพิ่ม props หรือ data ที่นี่ได้หากต้องการเนื้อหาที่เป็นไดนามิกมากขึ้น
};
</script>

<style scoped>
.maeai-fight-values {
  font-family: 'Arial', sans-serif;
  color: #333;
  padding: 20px;
  max-width: 800px; /* กำหนดความกว้างสูงสุดของบล็อกเนื้อหาทั้งหมด */
  margin: 0 auto; /* จัดให้อยู่กึ่งกลางหน้าจอ */
}

h1 {
  color: #6a0dad;
  text-align: center;
  margin-bottom: 30px;
  font-size: 2.5em;
}

.values-list {
  /* No specific styles needed here unless you want to add padding/margin to the whole list */
}

.value-item {
  display: flex; /* ทำให้หัวข้อและคำอธิบายอยู่เคียงข้างกัน */
  align-items: flex-start; /* จัดเรียงเนื้อหาให้อยู่ด้านบนของแต่ละแถว */
  margin-bottom: 15px; /* ระยะห่างระหว่างแต่ละแถวของค่า */
  font-size: 1.2em;
}

.value-title {
  display: flex; /* เพื่อจัดตัวอักษรและชื่อค่าให้อยู่ด้วยกัน */
  align-items: baseline;
  font-weight: bold;
  color: #333;
  width: 280px; /* ปรับความกว้างตรงนี้ เพื่อควบคุมความกว้างของคอลัมน์ซ้ายสุด (ชื่อค่า) */
  flex-shrink: 0; /* ป้องกันไม่ให้คอลัมน์ชื่อค่าหดตัว */
  margin-right: 20px; /* ระยะห่างระหว่างคอลัมน์ชื่อค่าและคอลัมน์คำอธิบาย */
  text-align: left; /* ตรวจสอบให้แน่ใจว่าข้อความเริ่มต้นจากขอบซ้ายในคอลัมน์ของมัน */
}

.value-letter {
  font-weight: bold;
  color: #ff0000; /* สีแดง */
  margin-right: 5px;
  font-size: 1.6em; /* **เพิ่มขนาดตัวอักษรให้ใหญ่ขึ้น** เพื่อให้โดดเด่น */
  white-space: nowrap; /* ป้องกันไม่ให้ตัวอักษรขึ้นบรรทัดใหม่ */
  /* **เพิ่มเงาข้อความเพื่อเพิ่มมิติ** */
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3); /* X-offset Y-offset blur-radius color */
  /* สามารถลองค่าอื่นๆ เช่น:
     text-shadow: 0 0 5px #ff0000, 0 0 10px #ff0000, 0 0 15px #ff0000; (สำหรับ glow effect)
     text-shadow: 1px 1px 0px #eee, 2px 2px 0px #ccc; (สำหรับ stacked shadow effect)
  */
}

.value-name {
  white-space: nowrap; /* ป้องกันไม่ให้ชื่อค่าขึ้นบรรทัดใหม่ */
}

.value-description-container {
  flex-grow: 1; /* ทำให้คอลัมน์คำอธิบายขยายเพื่อใช้พื้นที่ที่เหลือทั้งหมด */
  color: #6a0dad;
  text-align: left; /* ตรวจสอบให้แน่ใจว่าข้อความเริ่มต้นจากขอบซ้ายในคอลัมน์ของมัน */
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .value-item {
    flex-direction: column; /* จัดเรียงองค์ประกอบในแนวตั้งบนหน้าจอขนาดเล็ก */
    align-items: flex-start;
  }

  .value-title {
    margin-right: 0;
    margin-bottom: 5px; /* เพิ่มระยะห่างด้านล่างหัวข้อเมื่อจัดเรียงซ้อนกัน */
    width: unset; /* ลบการกำหนดความกว้างคงที่เมื่อจัดเรียงซ้อนกัน */
  }

  .value-letter {
    font-size: 1.4em; /* ปรับขนาดตัวอักษรใน responsive */
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.2); /* ปรับเงาใน responsive */
  }

  h1 {
    font-size: 2em;
  }
}

@media (max-width: 480px) {
  .maeai-fight-values {
    padding: 10px;
  }

  .value-item, .value-title, .value-description-container {
    font-size: 1em;
  }

  h1 {
    font-size: 1.8em;
  }
}
</style>