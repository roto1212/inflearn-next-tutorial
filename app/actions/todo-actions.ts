'use server';

let TODOS: string[] = [
  "Go to the grocery store",
];
export const getTodos = async () => {
  return TODOS;
};
export const createTodo = async (data: string) => {
  // sleep(1000);
  await new Promise((resolve) => setTimeout(resolve, 1000));
  TODOS.push(data);
  return TODOS
}