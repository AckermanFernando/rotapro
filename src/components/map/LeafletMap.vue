<script setup lang="ts">
import { onMounted, onBeforeUnmount, watch, ref } from 'vue'
import L from 'leaflet'

const props = withDefaults(
  defineProps<{
    lat?: number
    lng?: number
    editable?: boolean
    height?: string
    markerColor?: string
  }>(),
  {
    lat: -3.7327, // Ceará (Brasil) default fallback center
    lng: -40.2456,
    editable: false,
    height: '260px',
    markerColor: '#1a73e8',
  },
)

const emit = defineEmits<{
  (e: 'update:position', payload: { lat: number; lng: number }): void
}>()

const mapEl = ref<HTMLDivElement | null>(null)
let map: L.Map | null = null
let marker: L.Marker | null = null

function buildIcon(color: string) {
  return L.divIcon({
    className: 'rp-map-marker',
    html: `<span style="background:${color}" class="rp-map-marker__dot"></span>`,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
  })
}

function initMap() {
  if (!mapEl.value) return
  map = L.map(mapEl.value, {
    center: [props.lat, props.lng],
    zoom: 16,
    zoomControl: true,
  })

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 19,
  }).addTo(map)

  marker = L.marker([props.lat, props.lng], {
    draggable: props.editable,
    icon: buildIcon(props.markerColor),
  }).addTo(map)

  if (props.editable) {
    marker.on('dragend', () => {
      const pos = marker!.getLatLng()
      emit('update:position', { lat: pos.lat, lng: pos.lng })
    })
    map.on('click', (e: L.LeafletMouseEvent) => {
      marker!.setLatLng(e.latlng)
      emit('update:position', { lat: e.latlng.lat, lng: e.latlng.lng })
    })
  }
}

function recenter(lat: number, lng: number) {
  if (!map || !marker) return
  map.setView([lat, lng], map.getZoom() < 15 ? 16 : map.getZoom())
  marker.setLatLng([lat, lng])
}

defineExpose({ recenter })

watch(
  () => [props.lat, props.lng],
  ([newLat, newLng]) => recenter(newLat, newLng),
)

onMounted(initMap)
onBeforeUnmount(() => {
  map?.remove()
  map = null
})
</script>

<template>
  <div ref="mapEl" class="rp-leaflet-map" :style="{ height }" />
</template>

<style>
.rp-leaflet-map {
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  z-index: 0;
}
.rp-map-marker__dot {
  display: block;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 3px solid #fff;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
}
</style>
