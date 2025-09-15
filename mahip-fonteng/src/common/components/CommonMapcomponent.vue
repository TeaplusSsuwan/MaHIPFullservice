<template>
  <div class="map-container">
    <div id="map-leaflet" ref="mapDiv"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue';
import 'leaflet/dist/leaflet.css'; // Import Leaflet's CSS
import L from 'leaflet'; // Import Leaflet's JS library

// eslint-disable-next-line
const props = defineProps({
  center: {
    type: Object,
    default: () => ({ lat: 20.038839145918928, lng: 99.3023620385968 }), // Default: Mae Chan, Chiang Rai, Thailand
  },
  zoom: {
    type: Number,
    default: 12,
  },
});

const mapDiv = ref(null);
const mapInstance = ref(null);
const markerInstance = ref(null);

// Fix for missing marker icon
delete L.Icon.Default.prototype._get  
// eslint-disable-next-line
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

watch(
  () => props.center,
  (newCenter) => {
    if (mapInstance.value) {
      mapInstance.value.setView(newCenter, props.zoom);
      if (markerInstance.value) {
        markerInstance.value.setLatLng(newCenter);
      }
    }
  },
  { deep: true }
);

watch(
  () => props.zoom,
  (newZoom) => {
    if (mapInstance.value) {
      mapInstance.value.setZoom(newZoom);
    }
  }
);

const initMap = () => {
  if (!mapDiv.value) {
    console.error('Map container not found.');
    return;
  }
  mapInstance.value = L.map(mapDiv.value).setView(
    props.center,
    props.zoom
  );
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(mapInstance.value);
  markerInstance.value = L.marker(props.center).addTo(mapInstance.value);
};

onMounted(() => {
  initMap();
});

onUnmounted(() => {
  if (mapInstance.value) {
    mapInstance.value.remove();
  }
});
</script>

<style scoped>
.map-container {
  width: 100%;
  height: 100%;
}
#map-leaflet {
  height: 100%;
  width: 100%;
  min-height: 500px;
}
</style>
