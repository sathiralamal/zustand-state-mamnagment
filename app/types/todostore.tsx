import Todo from "./todo";

interface TodoStore {
  todos: Todo[];
  addTodo: (text: string) => void;
  updateState: (id: string) => void;
}

export default TodoStore;
