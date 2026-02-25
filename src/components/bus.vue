<script setup lang="ts">
import { onMounted, watch } from "vue";
import L from "leaflet";
import 'leaflet/dist/leaflet.css';
import type { BusStations } from "../types/bus";
//声明地图、图层、折线
let map: L.Map
let stationLayer: L.LayerGroup
let routeline: L.Polyline
//接收数组、中心点坐标
const props = defineProps<{
  stations: BusStations[]
  centerlocation: number[]
}>()
//发送点击点坐标
const emit = defineEmits<{
  (e: 'add-station', lat: number, lng: number): void
}>()
//画线
const drawRoute = (stations: BusStations[]) => {
  if (routeline) {
    map.removeLayer(routeline)
  }
  const latlngs = stations.map((item) => item.location as [number, number])
  routeline = L.polyline(latlngs, { color: 'red', weight: 5, opacity: 0.5 }).addTo(map)
}
//生命周期：包括地图加载、图层加载、初始数据加载，点击事件、画线
onMounted(() => {
  map = L.map("map-container").setView([22.543967, 114.08336], 13);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; OpenStreetMap contributors',
  }).addTo(map);

  stationLayer = L.layerGroup().addTo(map)

  // 初始加载数据
  if (props.stations) {
    props.stations.forEach((item) => {
      L.marker([item.location[0], item.location[1]])
        .bindPopup(item.name)
        .addTo(stationLayer)
    })
  }
  map.on('click', (e: L.LeafletMouseEvent) => {

    emit('add-station', e.latlng.lat, e.latlng.lng)

  })
  drawRoute(props.stations)
})
//数组变化：清空画点图层，重新添加入图层、气泡、点击飞行事件
watch(() => props.stations, (newList) => {
  if (!stationLayer) return
  stationLayer.clearLayers()
  newList.forEach((item) => {
    L.marker([item.location[0], item.location[1]])
      .bindPopup(item.name)
      .addTo(stationLayer)
      .on('click', (e) => {
        map.flyTo(e.latlng, 15)

      })
  })
  drawRoute(newList)
}, { deep: true })
//中心点变化带来飞行动画
watch(() => props.centerlocation, (newCenter) => {
  if (!map) return
  map.flyTo(newCenter as [number, number], 15)
}, { deep: true })

</script>
<template>
  <div id="map-container">

  </div>
</template>
<style>
#map-container {
  height: 400px;
}
</style>
