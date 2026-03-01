import { Controller, Get, Post, Put, Delete, Patch, Body } from '@nestjs/common';
import { TasksService } from './tasks.service';

@Controller('/tasks')
export class TasksController {
  tasksService: TasksService;

  constructor(tasksService: TasksService) {
    this.tasksService = tasksService;
  }

  @Get()
  getAllTasks() {
    return this.tasksService.getTasks();
  }
  
  @Post()
  createTask(@Body() task: any ) {
    console.log(task);
    return this.tasksService.createTask();
  }
  
  @Put() // {title: 'tarea1', status: false} -> {title: 'tarea actualizada',
  //  status: true}
  updateTask() {
    return this.tasksService.updateTask();
  }

  @Delete()
  deleteTask() {
    return this.tasksService.deleteTask();
  }

  @Patch()// {title: 'tarea1', status: false} -> {status: true}
  updateTaskStatus() {
    return this.tasksService.updateTaskStatus() ;
  }
}



