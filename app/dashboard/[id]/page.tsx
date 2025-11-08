interface DashboardDetailProps {
  params: { id: string };
  searchParams: { [key: string]: string | string[] | undefined };
}

export default function DashboardDetail({ params, searchParams }: DashboardDetailProps) {
  return <div>
    <p>대시보드 디테일인디?</p> 
    <p>id: {params.id}</p>
    <p>code: {searchParams.code}</p>
    <p>date: {searchParams.date}</p>
  </div>;
}