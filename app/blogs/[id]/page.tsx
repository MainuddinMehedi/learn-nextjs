import { notFound } from "next/navigation";

export default function BlogPage({ params }: { params: { id: string } }) {
  const { id } = params;

  if (id >= "3") {
    notFound();
  }

  return (
    <div className="mt-6">
      <h1>The blog id is: {id}</h1>
    </div>
  );
}
