import { create } from 'zustand';
import { taskAPI } from '../services/api';

export const useTaskStore = create((set, get) => ({
  tasks: [],
  filters: {
    status: '',
    priority: '',
    search: ''
  },
  loading: false,
  error: null,

  fetchTasks: async () => {
    set({ loading: true, error: null });
    try {
      const { data } = await taskAPI.getTasks(get().filters);
      set({ tasks: data, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  createTask: async (taskData) => {
    try {
      const { data } = await taskAPI.createTask(taskData);
      set((state) => ({ tasks: [data, ...state.tasks] }));
      return data;
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  updateTask: async (id, taskData) => {
    try {
      const { data } = await taskAPI.updateTask(id, taskData);
      set((state) => ({
        tasks: state.tasks.map((task) => (task.id === id ? data : task))
      }));
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  deleteTask: async (id) => {
    try {
      await taskAPI.deleteTask(id);
      set((state) => ({
        tasks: state.tasks.filter((task) => task.id !== id)
      }));
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  setFilters: (filters) => {
    set({ filters });
    get().fetchTasks();
  }
}));