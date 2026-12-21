import {type Task, TaskStatus} from "~/model/Task";

export const mockTasks: Task[] = [
    {
        id: "task-001",
        task: "Подготовить макет календаря",
        date: "2026-10-18",
        status: TaskStatus.done,
    },
    {
        id: "task-002",
        task: "Добавить навигацию по месяцам",
        date: "2026-10-19",
        status: TaskStatus.undone,
    },
    {
        id: "task-003",
        task: "Проверить адаптивность календаря",
        date: "2026-10-20",
        status: TaskStatus.undone,
    },
    {
        id: "task-004",
        task: "Подготовить тестовые задачи",
        date: "2026-10-20",
        status: TaskStatus.done,
    },
    {
        id: "task-005",
        task: "Обсудить структуру данных",
        date: "2026-10-22",
        status: TaskStatus.undone,
    },
    {
        id: "task-006",
        task: "Собрать обратную связь",
        date: "2026-10-25",
        status: TaskStatus.undone,
    },
];