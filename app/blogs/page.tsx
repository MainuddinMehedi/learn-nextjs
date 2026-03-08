import Link from "next/link";

function Blogs() {
  const blogs = [
    {
      id: 1,
      title: "First Blog Post",
      content: "This is the first blog post content",
    },
    {
      id: 2,
      title: "Second Blog Post",
      content: "This is the second blog post content",
    },
  ];

  return (
    <main className="mt-10">
      <h1 className="text-5xl">Blog Page</h1>
      <ul className="my-5">
        {blogs.map((blog) => (
          <li key={blog.id} className="border p-5">
            <Link href={`/blogs/${blog.id}`}>
              <h2>{blog.title}</h2>
            </Link>

            <p>{blog.content}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default Blogs;
