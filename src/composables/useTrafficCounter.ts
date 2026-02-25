// c:/Users/SUTPC/Desktop/study/my-vue3-app/src/composables/useTrafficCounter.ts

import { ref, computed } from 'vue'

export function useTrafficCounter(initialValue = 0) {
  // 1. 定义响应式数据 (柜子)
  const count = ref(initialValue)

  // 2. 定义计算属性 (缓存)
  const congestionIndex = computed(() => count.value * 2)

  // 3. 定义修改方法 (钥匙)
  const addVehicle = () => count.value++
  const reset = () => count.value = 0

  // 4. 必须将需要给外部使用的东西 return 出来
  return {
    count,
    congestionIndex,
    addVehicle,
    reset
  }
}
