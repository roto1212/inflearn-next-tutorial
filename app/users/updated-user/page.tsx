"use client";
import { userState } from "@/app/recoil/atoms";
import { useRecoilValue } from "recoil";

export default function UpdateUserPage() {
  const user = useRecoilValue(userState);
  return <div>

    <h1>유저 업데이트 페이지</h1>
    <div>Updated User Email: {user.email}</div>
    <div>Updated User Name: {user.name}</div>
  </div>;
}