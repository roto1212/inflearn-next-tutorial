"use client";
import { useEffect, useState } from "react"
import searchUsers from "../actions/user-actions";

interface User {
  id: number; 
  name: string;
};
export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    searchUsers('Alice').then((data) => setUsers(data));
  }, []);
  return <main>
    {users.map((user: any) => (
      <div key={user.id}>
        {user.id} - {user.name}
      </div>
    ))}
  </main>
}