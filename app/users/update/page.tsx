"use client";
import { userState } from "@/app/recoil/atoms";
import Link from "next/link";
import { useRecoilState } from "recoil"

export default function UpdateUserPage() {
  const [user, setUser] = useRecoilState(userState);

  return <div>
    <h1>유저 업데이트 페이지</h1>
    <input type="email" value={user.email} onChange={e => setUser((prev) => ({...prev, email: e.target.value}))} />
    <input type="text" value={user.name} onChange={e => setUser((prev) => ({...prev, name: e.target.value}))} />
    <Link href="/users/updated-user">업데이트 된 유저</Link>
  </div>
}