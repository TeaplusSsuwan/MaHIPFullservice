<template>
  <div class="management-policy-section">
    <h1 class="section-heading">นโยบายผู้บริหาร</h1>

    <div class="policy-container">
      <div class="policy-content">
        <h2 class="policy-title">นโยบายการบริหารงานโรงพยาบาลแม่อาย</h2>

        <p class="policy-description">
          "มุ่งเน้นผลสัมฤทธิ์ โดยใช้หลักธรรมาภิบาล สร้างความสามัคคีในองค์กร
          เน้นการทำงานเป็นทีม พัฒนาโรงพยาบาลแม่อาย โรงพยาบาลชุมชนชายแดนให้มีคุณภาพ
          ตามมาตรฐาน ผู้รับบริการปลอดภัยและไว้วางใจ ผู้ให้บริการมีความสุข โดยยึดแนวทาง
          การดำเนินงานตามยุทธศาสตร์ชาติระยะ 20 ปี (ด้านสาธารณสุข) ร่วมขับเคลื่อนค่านิยม
          กระทรวงสาธารณสุข MOPH ให้เป็นรูปธรรมเพื่อนำไปสู่การสร้างวัฒนธรรมองค์กรที่ยั่งยืน"
        </p>
      </div>

      <div class="director-info">
        <img  src= '../../../../assets/image/pd.jpg'  alt="นายเฉลิม โพธาราภรณ์" class="director-photo" />

        <p class="director-name">นายแพทย์เฉลิม โพธานารักษ์</p>
        <p class="director-title">ผู้อำนวยการโรงพยาบาลแม่อาย</p>
      </div>
    </div>
  </div>
</template>

<script>

export default {
  name: 'ManagementPolicy', // ตั้งชื่อคอมโพเนนต์
  data() {
    return {
    };
  }
};
</script>

<style scoped>
/* Scoped CSS ensures these styles only apply to this component */
.management-policy-section {
  font-family: 'Prompt', sans-serif; /* แนะนำให้ใช้ Font ที่รองรับภาษาไทย */
  padding: 40px 20px;
  background-color: #f8f9fa; /* Light background for the section */
  color: #333;
  text-align: center;
}

.section-heading {
  font-size: 2.5em;
  color: #004d40; /* Darker green/blue for headings */
  margin-bottom: 40px;
  text-align: center;
  font-weight: bold;
}

.policy-container {
  display: flex;
  flex-wrap: wrap; /* Allows items to wrap on smaller screens */
  justify-content: center;
  align-items: flex-start; /* Align items to the top */
  gap: 40px; /* Space between the policy content and director info */
  max-width: 1200px;
  margin: 0 auto; /* Center the container */
  background-color: #e0f2f7; /* Light blue background for the box */
  padding: 40px;
  border-radius: 10px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.policy-content {
  flex: 2; /* Takes more space */
  min-width: 300px; /* Minimum width to prevent squishing */
  text-align: left;
  padding-right: 20px; /* Space between content and image */
}

.policy-title {
  font-size: 1.8em;
  color: #004d40;
  margin-bottom: 20px;
  font-weight: bold;
}

.policy-description {
  font-size: 1.1em;
  line-height: 1.8;
  color: #555;
}

.director-info {
  flex: 1; /* Takes less space */
  min-width: 250px; /* Minimum width for director info */
  display: flex;
  flex-direction: column;
  align-items: center; /* Center director info */
  text-align: center;
}

.director-photo {
  width: 200px; /* Set a fixed width */
  height: 200px; /* Set a fixed height */
  border-radius: 50%; /* Make it round */
  object-fit: cover; /* Cover the area, cropping if necessary */
  border: 5px solid #fff; /* White border */
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15); /* Soft shadow */
  margin-bottom: 15px;
}

.director-name {
  font-size: 1.3em;
  font-weight: bold;
  color: #004d40;
  margin-bottom: 5px;
}

.director-title {
  font-size: 1em;
  color: #777;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .policy-container {
    flex-direction: column; /* Stack items vertically on small screens */
    padding: 30px;
  }

  .policy-content {
    padding-right: 0; /* Remove padding when stacked */
    text-align: center; /* Center text on small screens */
  }

  .director-info {
    margin-top: 30px; /* Add some space when stacked */
  }

  .section-heading {
    font-size: 2em;
    margin-bottom: 30px;
  }

  .policy-title {
    font-size: 1.5em;
  }

  .policy-description {
    font-size: 1em;
  }
}
</style>