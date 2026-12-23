import {AbstractCommand} from "./AbstractCommand";
import {TaskList} from "../models/TaskList";
import {Task} from "../models/Task";

export class UpdateTaskCommand extends AbstractCommand {
    private oldTask: Task | undefined;

    constructor(
        private taskList: TaskList,
        private taskId: string,
        private updates: Partial<Task>
    ) {
        super();
    }

    execute(): void {
        const task = this.taskList.getTaskById(this.taskId);
        this.oldTask = task && structuredClone(task);
        this.taskList.updateTask(this.taskId, this.updates);
    }

    undo(): void {
        this.oldTask && this.taskList.addTask(this.oldTask);
    }
}
