<template>
  <div id="contact-container">
    <header class="app-header">
      <h1 class="text-3xl font-bold">แผนที่</h1>
    </header>

    <main class="main-content">
      <section class="map-section">
        <!-- Free Map Component with dynamic props -->
        <CommonMapComponent
          :center="mapCenter"
          :zoom="mapZoom"
        />
      </section>

      <section class="contact-section">
        <div class="contact-content">
          <h3 class="text-xl font-semibold mb-2">ช่องทางติดต่อ</h3>
          <p><strong>อีเมล:</strong> saraban.maeaihos@gmail.com</p>
          <p><strong>โทรสาร:</strong> 053 459 038</p>
          <p><strong>โทรศัพท์:</strong> 053 459 036</p>
          <p><strong>ที่อยู่:</strong> โรงพยาบาลแม่อาย 191 หมู่ 8 ตำบล มะลิกา, อำเภอ แม่อาย, จังหวัด เชียงใหม่, ประเทศไทย</p>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import CommonMapComponent from '../../../common/components/CommonMapcomponent.vue';

// Reactive state for map properties
const mapCenter = ref({ lat: 20.038839145918928, lng: 99.3023620385968 });
const mapZoom = ref(16);
</script>

<style scoped>
#contact-container {
  padding: 0 2rem;
  font-family: "Prompt", sans-serif;
  background-color: #f0f2f5;
  min-height: 100vh;
}

.app-header {
  background-color: #007bff;
  color: white;
  padding: 40px 60px;
  border-radius: 8px;
  margin-bottom: 30px;
  text-align: left;
}

.app-header h1 {
  color: #ffffff;
}

.main-content {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem;
}

.map-section {
  width: 100%;
  max-width: 1200px;
  margin-bottom: 2rem;
}

.contact-section {
  width: 100%;
  max-width: 1200px;
  padding: 2rem;
  background-color: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  text-align: left;
}

.contact-content {
  margin: 0 auto;
}

.contact-content p {
  margin-bottom: 0.5rem;
}

/* ลบส่วนของ controls-panel และ app-footer ออกทั้งหมด */
</style>
