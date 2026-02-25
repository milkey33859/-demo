// 使用联合类型（Union Types），这在现代 Vue3 项目中是更推荐的写法
export type Priority = 'low' | 'medium' | 'high';

export type TaskStatus = 'pending' | 'completed' | 'in_progress';

export interface InspectionTask {
  id: string;
  title: string;
  priority: Priority; 
  status: TaskStatus; 
  createdAt: string;
  location?: [number, number]; // [纬度, 经度]
}
