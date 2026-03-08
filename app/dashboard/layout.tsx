import Link from "next/link"

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {

  return (
    <div className="py-10">
      <h1 className="text-5xl pb-5 text-center">Dashboard</h1>
      <h1 className="text-3xl">This comes from root of dashboard</h1>

      <div className="border-b">
        <Link href={'/dashboard/users'} className="pr-3">user</Link>
        <Link href={'/dashboard/admins'}>admins</Link>
      </div>

      {children}
    </div>
  )
}

export default DashboardLayout
