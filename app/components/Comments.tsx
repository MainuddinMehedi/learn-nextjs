export default async function Comments({promise}) {
  const comments = await promise;

  return (
    <div className="mt-10">
      <h1 className="text-5xl mb-6">Comments</h1>
      <ul className="space-y-5">
        {comments.map((comment) => (
          <li key={comment.id} className="bg-slate-600/10 p-5">
            {comment.body}
          </li>
        ))}
      </ul>
    </div>
  );
}
