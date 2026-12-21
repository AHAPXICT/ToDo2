export type Task = {
    id: string;
    task: string;
    date: string;
    status: TaskStatus
}

export enum TaskStatus {
    done,
    undone,
}