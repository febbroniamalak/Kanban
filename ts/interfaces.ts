export interface myTask {
  id: number;
  title: string;
  priority: string;
  description: string;
  date: string;
}

export interface myTasks {
  todo: myTask[];
  progress: myTask[];
  completed: myTask[];
}
