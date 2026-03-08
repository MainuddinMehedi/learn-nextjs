import Link from "next/link"


const AdminsLayout = () => {
  return (
    <div>
        <h1>Admin specific layout to check out route groups</h1>
        <Link href={'/dashboard/analytics'} className="pr-3">analytics</Link>
    </div>
  )
}

export default AdminsLayout