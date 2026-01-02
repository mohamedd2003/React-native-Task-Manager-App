
import { TaskDto } from "@/app/src/types/tasks.types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import Toast from 'react-native-toast-message';
import uuid from 'react-native-uuid';

/**
 * Custom hook to manage task-related state and persistence.
 * Handles CRUD operations, local storage synchronization, and modal states.
 */
export function useTask() {
  const [task, setTask] = useState<string>('')
  const [tasks, setTasks] = useState<TaskDto[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<string | null>(null);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<TaskDto | null>(null);

  /**
   * Effect to initialize the component by loading tasks from AsyncStorage.
   * Runs only once on component mount.
   */
  useEffect(() => {
    const loadTasks = async () => {
      try {
        const jsonValue = await AsyncStorage.getItem('@tasks');
        if (jsonValue != null) {
          setTasks(JSON.parse(jsonValue));
        }

      } catch (e) {
        Toast.show({
          type: 'error',
          text1: 'Failed to load tasks',
          position: 'top',
        },);
      }
    };
    loadTasks();
  }, []);

  /**
   * Handles the creation of a new task.
   * Validates input, generates a unique ID, updates state, and persists data.
   * @param taskText - The content of the new task.
   */
  const handleAddTask = (taskText: string) => {

    if (!taskText.trim()) {
      Toast.show({
        type: 'error',
        text1: 'Task cannot be empty',
        position: 'top',
      },);

      return;
    }
    if (taskText.length < 10) {
      Toast.show({
        type: 'error',
        text1: 'Task cannot be less than 10 characters',
        position: 'top',
      },);

      return;
    }

    const newTask: TaskDto = {
      id: uuid.v4().toString(),
      task: taskText,
      completed: false
    }
    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);
    saveTasks(updatedTasks);
    setTask('');
    Toast.show({
      type: 'success',
      text1: 'Task added successfully',
      position: 'top',
    },);
  }

  /**
   * Prepares a task for deletion by setting target ID and opening the confirmation modal.
   * @param id - The unique ID of the task to delete.
   */
  const confirmDelete = (id: string) => {
    setTaskToDelete(id);
    setIsModalVisible(true);
  };

  /**
   * Prepares a task for editing by setting the task object and opening the edit modal.
   * @param taskItem - The task object to be edited.
   */
  const confirmEdit = (taskItem: TaskDto) => {
    setTaskToEdit(taskItem);
    setIsEditModalVisible(true);
  };

  /**
   * Updates an existing task's description.
   * Validates input, updates state/storage, and handles modal closure.
   * @param id - The ID of the task to update.
   * @param newText - The new content for the task.
   */
  const updateTask = (id: string, newText: string) => {
    if (!newText.trim()) {
      Toast.show({
        type: 'error',
        text1: 'Task cannot be empty',
        position: 'top',
      });
      return;
    }
    const updatedTasks = tasks.map(t =>
      t.id === id ? { ...t, task: newText } : t
    );
    setTasks(updatedTasks);
    saveTasks(updatedTasks);
    setIsEditModalVisible(false);
    setTaskToEdit(null);
    setTimeout(() => {
      Toast.show({
        type: 'success',
        text1: 'Task updated successfully',
        position: 'top',
      });
    }, 100);
  };

  /**
   * Persists the provided task list to AsyncStorage.
   * @param tasksToSave - The array of tasks to be saved.
   */
  const saveTasks = async (tasksToSave: TaskDto[]) => {
    try {
      await AsyncStorage.setItem('@tasks', JSON.stringify(tasksToSave));
    } catch (e) {
      console.log('Failed to save tasks', e);
    }
  };

  /**
   * Toggles the completion status (completed/pending) of a specific task.
   * @param id - The ID of the task to toggle.
   */
  const toggleTaskCompletion = (id: string) => {
    const updatedTasks = tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    setTasks(updatedTasks);
    saveTasks(updatedTasks);
    Toast.show({
      type: 'success',
      text1: 'Task status updated',
      position: 'top',
    });
  };

  /**
   * Removes a task from the state and storage.
   * @param id - The ID of the task to be permanently deleted.
   */
  const deleteTask = (id: string) => {
    const updatedTasks = tasks.filter(t => t.id !== id);
    setTasks(updatedTasks);
    saveTasks(updatedTasks);
    Toast.show({
      type: 'success',
      text1: 'Task deleted successfully',
      position: 'top',
    });
  };

  return {
    task,
    setTask,
    tasks,
    handleAddTask,
    confirmDelete,
    toggleTaskCompletion,
    deleteTask,
    isModalVisible,
    setIsModalVisible,
    taskToDelete,
    setTaskToDelete,
    confirmEdit,
    isEditModalVisible,
    setIsEditModalVisible,
    updateTask,
    taskToEdit,
    setTaskToEdit
  }
}