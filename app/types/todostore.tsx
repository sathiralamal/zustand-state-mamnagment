import Todo from "./todo";

interface TodoStore {
  todos: Todo[];
  addTodo: (text: string) => void;
  updateTodo: (id: string, updates: Partial<Todo>) => void;
  deleteTodo: (id: string) => void;
  // backward compatible helper (keeps original name)
  updateState: (id: string) => void;
}

export default TodoStore;
