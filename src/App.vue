<script setup lang="ts">
import { onMounted, ref, watch } from "vue";
import BusMap from "./components/bus.vue";
import type { BusStations } from "./types/bus";
import L from "leaflet";
import 'leaflet/dist/leaflet.css';
//0.创造数组、中心点坐标、最后点击车站
const busStations = ref<BusStations[]>([
  { id: '1', name: '华强北', location: [22.543967, 114.08336], lines: ['M102', '101', '高峰专线1'], district: '福田区' },
  { id: '2', name: '岗厦', location: [22.443967, 114.11336], lines: ['M102', '101', '高峰专线1'], district: '福田区' },
]);
const centerlocation = ref<number[]>([22.543967, 114.08336]);
const lastSelectedStation = ref<BusStations | null>(null)

//实现功能：1.添加点击地图坐标（地图）  2.删除对应坐标  3.飞行坐标中心点改变
const handleAddBusStation = (lat: number, lng: number) => {
  const name = prompt('请输入站点名')
  if (name) {
    const newStation: BusStations = {
      id: Math.random().toString(),
      name: name,
      location: [lat, lng],
      lines: ['待定'],
      district: '新区域'
    }
    busStations.value.push(newStation)
  }
}
const deleteBusStation = (id: string) => {
  busStations.value = busStations.value.filter((item) => item.id != id)
}
//点击li后触发两个函数：中心点变化、计算距离
const FlytoStation = (item: BusStations) => {
  centerlocation.value = item.location
  //实现功能：4.点击后计算两点距离
  if (lastSelectedStation.value) {
    const p1 = L.latLng(lastSelectedStation.value.location[0], lastSelectedStation.value.location[1])
    const p2 = L.latLng(item.location[0], item.location[1])
    const distance = p1.distanceTo(p2)
    alert(`${lastSelectedStation.value.name}距离${item.name}还有${distance.toFixed(2)}米`)
    lastSelectedStation.value = null;
  }
  else {
    lastSelectedStation.value = item;
  }
}

//实现功能：5.手动添加坐标点加入数组（搜索框）
const inputlat = ref('')
const inputlng = ref('')
const addls = () => {
  handleAddBusStation(Number(inputlat.value), Number(inputlng.value))
  inputlat.value = ''
  inputlng.value = ''
}

//实现功能：6.地图初始化将数组存入内存
watch(busStations, () => {
  localStorage.setItem('busStations', JSON.stringify(busStations.value))
}, { deep: true })
onMounted(() => {
  if (localStorage.getItem('busStations')) {
    busStations.value = JSON.parse(localStorage.getItem('busStations') || '[]')
  }
})
</script>

<template>

  <div class="container">
    <h3>公交站点模拟器</h3>
    <span>
      <input type="text" placeholder="请输入经度" v-model="inputlat" />
      <input type="text" placeholder="请输入纬度" v-model="inputlng" />
      <button @click="addls">确定添加</button>
    </span>
    <ul v-for="item in busStations" :key="item.id">
      <li @click="FlytoStation(item)">
        <p>站点名: {{ item.name }}</p>
        <p>经纬度: {{ item.location }}</p>
        <p>所属线路: {{ item.lines }}</p>
        <p>所属行政区: {{ item.district }}</p>
        <button @click.stop="deleteBusStation(item.id)">
          删除
        </button>
      </li>
    </ul>
    <BusMap :stations="busStations" :centerlocation="centerlocation" @add-station="handleAddBusStation" />
  </div>
</template>
