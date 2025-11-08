import {NextResponse} from 'next/server';

const db = [
  {id: 1, name: 'Alice'},
  {id: 2, name: 'Bob'},
  {id: 3, name: 'Charlie'},
];
export async function GET(request: Request) {
  const searchParams = new URL(request.url).searchParams;
  const name = searchParams.get('name') as string;
  const users = db.filter((user) => user.name.includes(name));
  return NextResponse.json(users);
}