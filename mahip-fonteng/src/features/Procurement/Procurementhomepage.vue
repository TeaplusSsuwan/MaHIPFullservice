<template>
  <div class="procurement-list-container">
    <header class="page-header-section">
      <h1>รายการประกาศจัดซื้อจัดจ้าง</h1>
      <p>แสดงรายการประกาศที่จัดเก็บในฐานข้อมูล</p>
    </header>

    <div class="table-container">
      <h2 class="table-title">รายการทั้งหมด</h2>
      <table class="procurement-data-table">
        <thead>
          <tr>
            <th>หัวข้อประกาศ</th>
            <th>ประเภทประกาศ</th>
            <th>วันที่ประกาศ</th>
            <th>การดำเนินการ</th>
          </tr>
        </thead>
        <tbody>
          <!-- Display loading and error messages directly in the table body -->
          <tr v-if="loading">
            <td colspan="4" class="loading-state">กำลังโหลดข้อมูล...</td>
          </tr>
          <tr v-else-if="error">
            <td colspan="4" class="error-state">
              <p>ไม่สามารถดึงข้อมูลได้: {{ error }}</p>
              <button @click="fetchProcurements" class="retry-button">ลองใหม่อีกครั้ง</button>
            </td>
          </tr>
          <tr v-else-if="procurements.length === 0">
            <td colspan="4" class="empty-state">ไม่พบรายการประกาศจัดซื้อจัดจ้าง</td>
          </tr>
          <!-- Loop through procurement items and display each one as a table row -->
          <tr v-for="procurement in procurements" :key="procurement.id">
            <td data-label="หัวข้อประกาศ">{{ procurement.title }}</td>
            <td data-label="ประเภทประกาศ">{{ procurement.update_info }}</td>
            <td data-label="วันที่ประกาศ">{{ procurement.published_date ? new Date(procurement.published_date).toLocaleDateString() : 'N/A' }}</td>
            <td class="action-cell">
              <!-- Action link to view details for the specific item -->
              <a @click="viewProcurementDetails(procurement.id)" class="view-link">
                ดูรายละเอียด &raquo;
              </a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import { MaHIP_API_BASE_URL } from '../../common/Constants';

export default {
  name: 'ProcurementListPage',
  data() {
    return {
      procurements: [], // Array to hold procurement data from the backend
      loading: true,
      error: null,
    };
  },
  mounted() {
    // Fetch procurement data from the backend when the component is mounted
    this.fetchProcurements();
  },
  methods: {
    /**
     * Fetches procurement data from the backend API.
     */
    async fetchProcurements() {
      this.loading = true;
      this.error = null;
      try {
        // Updated API endpoint as per the user's request
        const response = await fetch(`${MaHIP_API_BASE_URL}/api/procurements`);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        // The data from the backend matches the new structure
        this.procurements = data;
        console.log('Fetched procurements:', this.procurements);
      } catch (error) {
        console.error('Failed to fetch procurements:', error);
        this.error = error.message;
        this.procurements = []; // Reset to empty array on failure
      } finally {
        this.loading = false;
      }
    },
    /**
     * Navigates to the details page for a specific procurement item.
     * @param {string} id - The ID of the procurement item to view details for.
     */
    viewProcurementDetails(id) {
      // Changed the route name from 'ProcurementDetails' to 'ProcurementDetail'
      // to match the user's new router configuration.
      this.$router.push({ name: 'ProcurementDetail', params: { id: id } });
    }
  }
};
</script>

<style scoped>
/* CSS ที่ปรับเปลี่ยนให้เข้ากับการแสดงผลแบบตารางและชื่อคลาสใหม่ */
@import url('https://fonts.googleapis.com/css2?family=Prompt:wght@400;700&display=swap');
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css');

.procurement-list-container {
  font-family: 'Prompt', sans-serif;
  text-align: left;
  color: #2c3e50;
  padding: 20px;
  background-color: #f8f9fa;
}

.page-header-section {
  background-color: #007bff;
  color: white;
  padding: 40px 20px;
  border-radius: 8px;
  margin-bottom: 30px;
  text-align: left;
}

.page-header-section h1 {
  font-size: 2em;
  margin-bottom: 5px;
}

.page-header-section p {
  font-size: 1em;
  opacity: 0.9;
}

.table-container {
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  padding: 20px;
  overflow-x: auto; /* Enables horizontal scroll on small screens */
}

.table-title {
  font-size: 1.5rem;
  font-weight: bold;
  color: #333;
  margin-bottom: 1.5rem;
  text-align: center;
}

.procurement-data-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

.procurement-data-table th,
.procurement-data-table td {
  padding: 12px 15px;
  border: 1px solid #dee2e6;
}

.procurement-data-table thead th {
  background-color: #f2f2f2;
  font-weight: bold;
  color: #333;
  text-transform: uppercase;
}

.procurement-data-table tbody tr:nth-child(even) {
  background-color: #f8f9fa;
}

.procurement-data-table tbody tr:hover {
  background-color: #e9f2ff;
  transition: background-color 0.3s ease;
}

.action-cell {
  white-space: nowrap;
}

.view-link {
  color: #007bff;
  text-decoration: none;
  font-weight: bold;
  cursor: pointer;
  transition: color 0.2s ease;
}

.view-link:hover {
  color: #0056b3;
  text-decoration: underline;
}

.loading-state,
.error-state,
.empty-state {
  text-align: center;
  font-size: 1rem;
  color: #888;
  padding: 2rem;
}

.error-state p {
  margin-bottom: 10px;
}

.retry-button {
  background-color: #ffc107;
  color: #333;
  border: none;
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: background-color 0.3s ease;
  font-family: 'Prompt', sans-serif;
}

.retry-button:hover {
  background-color: #e0a800;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .page-header-section h1 {
    font-size: 1.5em;
  }
  .procurement-data-table,
  .procurement-data-table thead,
  .procurement-data-table tbody,
  .procurement-data-table th,
  .procurement-data-table td,
  .procurement-data-table tr {
    display: block;
  }
  .procurement-data-table thead tr {
    position: absolute;
    top: -9999px;
    left: -9999px;
  }
  .procurement-data-table tr {
    border-bottom: 2px solid #ccc;
    margin-bottom: 1rem;
  }
  .procurement-data-table td {
    border: none;
    border-bottom: 1px solid #eee;
    position: relative;
    padding-left: 50%;
    text-align: right;
  }
  .procurement-data-table td::before {
    content: attr(data-label);
    position: absolute;
    top: 0;
    left: 6px;
    width: 45%;
    padding-right: 10px;
    white-space: nowrap;
    font-weight: bold;
    text-align: left;
  }
}
</style>
