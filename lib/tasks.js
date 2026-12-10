import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";
import { getFirebaseDb } from "./firebase";

/**
 * Firestore structure:
 * Collection: tasks
 * Document fields:
 *   - userId: string (Firebase Auth UID)
 *   - title: string
 *   - description: string
 *   - completed: boolean
 *   - createdAt: timestamp
 *   - updatedAt: timestamp
 */

function getTasksCollection() {
  return collection(getFirebaseDb(), "tasks");
}

export function subscribeToUserTasks(userId, { onData, onError }) {
  const tasksQuery = query(
    getTasksCollection(),
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );

  return onSnapshot(
    tasksQuery,
    (snapshot) => {
      const tasks = snapshot.docs.map((taskDoc) => ({
        id: taskDoc.id,
        ...taskDoc.data(),
      }));
      onData(tasks);
    },
    (error) => {
      onError(error);
    }
  );
}

export async function createTask(userId, { title, description }) {
  return addDoc(getTasksCollection(), {
    userId,
    title: title.trim(),
    description: (description || "").trim(),
    completed: false,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function updateTask(taskId, { title, description }) {
  const taskRef = doc(getFirebaseDb(), "tasks", taskId);
  return updateDoc(taskRef, {
    title: title.trim(),
    description: (description || "").trim(),
    updatedAt: serverTimestamp(),
  });
}

export async function toggleTaskComplete(taskId, completed) {
  const taskRef = doc(getFirebaseDb(), "tasks", taskId);
  return updateDoc(taskRef, {
    completed,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteTask(taskId) {
  const taskRef = doc(getFirebaseDb(), "tasks", taskId);
  return deleteDoc(taskRef);
}
