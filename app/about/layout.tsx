import Link from "next/link";

function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-6">
      <nav>
        <ul className="flex gap-6">
          <li>
            <Link href={"/about/mission"}>Mission</Link>
          </li>
          <li>
            <Link href={"/about/vision"}>Vision</Link>
          </li>
        </ul>
      </nav>
      {children}
    </div>
  );
}

export default AboutLayout;
