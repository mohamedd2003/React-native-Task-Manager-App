export type TaskDto = {
    id: string;
    task: string;
    completed: boolean;
}
export type TaskListProps = {
    tasks: TaskDto[];
    toggleTaskCompletion: (id: string) => void;
    confirmDelete: (id: string) => void;
    deleteTask: (id: string) => void;
    isModalVisible: boolean;
    setIsModalVisible: (visible: boolean) => void;
    taskToDelete: string | null;
    setTaskToDelete: (id: string | null) => void;
    confirmEdit: (task: TaskDto) => void;
    setIsEditModalVisible: (visible: boolean) => void;
    isEditModalVisible: boolean;
    updateTask: (id: string, newText: string) => void;
    taskToEdit: TaskDto | null;
    setTaskToEdit: (task: TaskDto | null) => void;
}
