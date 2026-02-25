export interface BusStations {
  id: string;
  name: string;
  location: [number, number]; // [纬度, 经度]
  lines: string[];           // 经过的公交线路，如 ["M102", "101", "高峰专线1"]
  district: string;          // 所属行政区
}
