'use client';

import { useMutation, useQuery } from "react-query";
import { createTodo, getTodos } from "../actions/todo-actions";
import { use, useState } from "react";
import { queryClient } from "../config/ReactQueryProvider";

export default function TodosPage() {
  const [todoInput, setTodoInput] = useState("");

  const todosQuery = useQuery({
    queryKey: ['todos'],
    queryFn: () => getTodos(), 
  });

  const createTodoMutation = useMutation({
    mutationFn: async () => {
      if (todoInput.trim() === "") throw new Error("TODO cannot be empty");
      return createTodo(todoInput);
    },
    onSuccess: () => {
      // todosQuery.refetch();
      queryClient.invalidateQueries(['todos']);
    },
    onError: (error: any) => {
      alert(error.message);
    }
  });
  return <div>
    <h1>Todos Page</h1>
    {/* 투두 생성 */}
    <input type="text" placeholder="Enter TODO" value={todoInput} onChange={(e) => setTodoInput(e.target.value)}/>
    <button onClick={() => createTodoMutation.mutate()}>
      {createTodoMutation.isLoading ? 'Creating...' : 'Create TODO'}
    </button>
    {/* 투두 리스트 */}
    {todosQuery.isLoading && <p>Loading...</p>}
    {todosQuery.data && todosQuery.data.map((todo, index) => (
      <p key={index}>{todo}</p>
    ))}
  </div>;
} 