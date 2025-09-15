<template>
  <div class="hospital-history-section">
    <div class="stepped-timeline-container">
      <div class="stepped-timeline-item step-1">
        <div class="step-card card-orange">
          <div class="card-content">
            <span class="card-year">พ.ศ.2526</span>
            <p class="card-description">
              เริ่มก่อตั้ง <br />
              โรงพยาบาลแม่อาย <br />
              ขนาด 10 เตียง
            </p>
          </div>
        </div>
      </div>

      <div class="stepped-timeline-item step-2">
        <div class="step-card card-red">
          <div class="card-content">
            <span class="card-year">พ.ศ.2536</span>
            <p class="card-description">
              ขยายการให้บริการ <br />
              เพิ่มจำนวนเตียงเป็น <br />
              30 เตียง
            </p>
          </div>
        </div>
      </div>

      <div class="stepped-timeline-item step-3">
        <div class="step-card card-blue">
          <div class="card-content">
            <span class="card-year">พ.ศ.2549</span>
            <p class="card-description">
              พ.ศ.2549 ได้พัฒนาเป็น <br />
              โรงพยาบาลขนาด 60 เตียง<br />
            </p>
          </div>
        </div>
      </div>

      <div class="stepped-timeline-item step-4">
        <div class="step-card card-green">
          <div class="card-content">
            <span class="card-year">พ.ศ.2567</span>
            <p class="card-description">
              พ.ศ.2567 ได้พัฒนาเป็น <br />
              โรงพยาบาลขนาด 90 เตียง<br />
              มาจนถึงปัจจุบัน
            </p>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script>
export default {
  name: 'HospitalHistory',
};
</script>

<style scoped>
/* Scoped CSS ensures these styles only apply to this component */
.hospital-history-section {
  font-family: 'Prompt', sans-serif;
  padding: 160px 20px;
  background-color: #f8f9fa; /* Light background for the section */
  color: #333;
  text-align: center;
}

.stepped-timeline-container {
  display: flex;
  justify-content: center;
  align-items: flex-end; /* Align items from the bottom */
  position: relative;
  max-width: 1200px; /* Adjust max-width as needed */
  margin: 0 auto;
  height: 300px; /* Adjusted height since poles are removed */
  padding-bottom: 0; /* No connecting line, so no bottom padding */
}

.stepped-timeline-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  height: 100%; /* Take full height of container */
  justify-content: flex-end; /* Push content to the bottom of the item */
  padding-bottom: 0; /* Ensure no extra padding pushes it up */
}

.step-card {
  width: 250px; /* Wider steps */
  min-height: 120px; /* Minimum height for consistency */
  border-radius: 8px; /* Softer corners */
  color: white;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  position: relative;
  z-index: 2; /* Base z-index for all cards */
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  transition: transform 0.3s ease, z-index 0s 0.3s, box-shadow 0.3s ease; /* Add z-index transition delay */
  padding: 15px; /* Padding inside the card */
  margin-bottom: 0; /* No overlap needed with pole if pole is removed */
}

/* New: Hover effect for step-card */
.step-card:hover {
  transform: scale(1.1); /* Enlarge the card by 10% */
  z-index: 10; /* Bring to front on hover */
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3); /* Enhance shadow on hover */
  transition: transform 0.3s ease, z-index 0s, box-shadow 0.3s ease; /* No delay on z-index when hovering */
}


.card-content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.card-year {
  font-size: 1.5em;
  font-weight: bold;
  margin-bottom: 8px;
  line-height: 1.2;
}

.card-description {
  font-size: 0.95em;
  line-height: 1.4;
}

/* Specific Card Colors - Match the reference image more closely */
.card-orange {
  background-color: #f7931e; /* Deeper orange for bottom step */
}
.card-red {
  background-color: #e65261; /* Pinkish-red for middle step */
}
.card-blue {
  background-color: #007bff; /* Standard blue for top step */
}
.card-green{
  background-color: #5fb645;
}


/* Hide the pole */
.step-pole {
  display: none;
}

/* Hide the arrow on top of the card */
.step-card::before {
  display: none;
}


/* Positioning for the stepped effect - Adjusted for no poles/lines */
.step-1 { /* Bottom step (Orange) */
  margin-bottom: 0; /* Aligns its bottom to the container bottom */
  position: relative;
}

.step-2 { /* Middle step (Red/Pink) */
  margin-bottom: 80px; /* Lift it up (adjust as needed for desired step height) */
  position: relative;
  margin-left: -50px; /* Overlap slightly with previous step */
}

.step-3 { /* Top step (Blue) */
  margin-bottom: 160px; /* Lift it up even more (adjust as needed) */
  position: relative;
  margin-left: -50px; /* Overlap slightly with previous step */
}

.step-4 { /* Top step (Blue) */
  margin-bottom: 240px; /* Lift it up even more (adjust as needed) */
  position: relative;
  margin-left: -50px; /* Overlap slightly with previous step */
}

/* Hide the horizontal connecting bars */
.stepped-timeline-item::after {
  display: none;
}


/* Responsive adjustments */
@media (max-width: 992px) {
  .stepped-timeline-container {
    flex-direction: column;
    align-items: center;
    height: auto; /* Auto height when stacked */
    padding-bottom: 20px;
  }
  .stepped-timeline-item {
    height: auto;
    justify-content: center;
    margin-bottom: 40px; /* Space between stacked items */
    margin-left: 0; /* Remove horizontal overlap */
    /* Reset margins for vertical layout */
  }
  .step-card {
    z-index: 2 !important; /* Reset z-index on mobile */
    width: 85%; /* Adjust width for mobile */
    min-height: unset;
    margin-bottom: 0;
    transform: scale(1) !important; /* Disable scale on mobile */
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2) !important; /* Reset shadow on mobile */
  }
  /* Ensure no remnants of hidden elements affect layout */
  .step-1, .step-2, .step-3 {
    margin-bottom: 40px; /* Consistent spacing on mobile */
    margin-left: 0;
  }
  .section-title {
    font-size: 2em;
    margin-bottom: 30px;
  }
  .card-year {
    font-size: 1.3em;
  }
  .card-description {
    font-size: 0.9em;
  }
}

@media (max-width: 768px) {
  .step-card {
    width: 90%;
  }
}
</style>