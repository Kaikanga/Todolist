import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from "react";
import { View, FlatList, StyleSheet, Text } from "react-native";
import TaskItem from "./components/TaskItem";
import TaskInput from "./components/TaskInput";
import { Task } from "./items/Task";
import { loadTasks, saveTasks } from "./storage/taskStorage";
import "react-native-get-random-values";
import { v4 as uuidv4 } from "uuid";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    (async () => {
      const saved = await loadTasks();
      setTasks(saved);
    })();
  }, []);

  const addTask = (text: string) => {
    const newTask: Task = {
      id: uuidv4(),
      text,
      completed: false,
    };
    const updated = [...tasks, newTask];
    setTasks(updated);
    saveTasks(updated);
  };

  const toggleTask = (id: string) => {
    const updated = tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTasks(updated);
    saveTasks(updated);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Text style={styles.header}>Todo List</Text>

      <TaskInput onAdd={addTask} />

      <FlatList
        data={tasks}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TaskItem task={item} onToggle={() => toggleTask(item.id)} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 60 },
  header: {
    fontSize: 28,
    textAlign: "center",
    marginBottom: 20,
  },
});
