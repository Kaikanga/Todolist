import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";
import { Task } from "../items/Task";

interface Props {
  task: Task;
  onToggle: () => void;
}

export default function TaskItem({ task, onToggle }: Props) {
  return (
    <Pressable onPress={onToggle} style={styles.row}>
      <Text style={[styles.text, task.completed && styles.completed]}>
        {task.text}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    padding: 14,
    borderBottomWidth: 1,
    borderColor: "#ccc",
  },
  text: {
    fontSize: 18,
  },
  completed: {
    textDecorationLine: "line-through",
    color: "gray",
  },
});