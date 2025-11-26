import AsyncStorage from "@react-native-async-storage/async-storage";
import { Task } from "../items/Task";

const STORAGE_KEY = "TASKS_V1";

export const saveTasks = async (tasks: Task[]) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.log("Error saving tasks", error);
  }
};

export const loadTasks = async (): Promise<Task[]> => {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEY);
    return json ? JSON.parse(json) : [];
  } catch (error) {
    console.log("Error loading tasks", error);
    return [];
  }
};