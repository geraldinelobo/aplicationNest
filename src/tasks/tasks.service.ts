import { Injectable } from "@nestjs/common";

export interface User{
    name: string;
    age: number;
}

@Injectable()
export class TasksService {

    getTasks(): User {
        return {name: 'pepe', age: 20};
    }

    createTask() {
        return 'creando tareas';
    }

    updateTask() {
        return 'actualizando tareas';
    }

    deleteTask() {
        return 'eliminando tareas';
    }

    updateTaskStatus() {
        return 'actualizando el estado de una tarea';
    }

    /* testing() {
        return 'Testing!!!!!';
    }
*/
}