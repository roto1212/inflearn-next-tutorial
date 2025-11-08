import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: 'Next.js tutorial',
  description: 'Next.js 튜토리얼 페이지입니다.',
};
export default function Home() {
  return (
    <main>
      <p>메인인디?</p>
      <Link href="/dashboard">대시보드로 가자!</Link>
    </main>
  );
}
