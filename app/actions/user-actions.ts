"use server";

export default async function searchUsers(name: string) {
  const db = [
    {id: 1, name: 'Alice'},
    {id: 2, name: 'Bob'},
    {id: 3, name: 'Charlie'},
  ];
    return db.filter((user) => user.name.includes(name));
}