import Link from "next/link";

const UsersLayout = () => {
  return (
    <div>
      <h1>Users specific layout to check route groups.</h1>

      <Link href={"/dashboard/analytics"} className="pr-3">
        analytics
      </Link>
    </div>
  );
};

export default UsersLayout;
