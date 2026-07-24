
import TaskClientWorkspace from '@/clientComponent/TaskClientWorkspace';
import { CreateTask } from '@/service/Task.Service';
import { TaskTable } from '@/service/Taskworkspace.service';

async function TaskServer() {
  const data = await TaskTable();
  console.log(data, 'here')
  return <TaskClientWorkspace data={data} />;
}

export default TaskServer;


export const createTaskAction = async (createTask) => {
  const response = await CreateTask(createTask);
  return response;
}

