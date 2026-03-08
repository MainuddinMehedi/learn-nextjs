import Comments from "@/app/components/Comments";
import getPost from "@/lib/getPost";
import getPostComments from "@/lib/getPostComment";
import { Suspense } from "react";

// Metadata's
export async function generateMetadata({ params }) {
  const { id } = params;
  const post = await getPost(id);

  return {
    title: post.title,
    description: post.description,
  };
}

export default async function page({ params }) {
  const { id } = await params;
  // don't call like this. cause it will await for the post and then go for comment
  // const post = await getPost(id);
  // const comments = await getPostComments(id);

  // instead call like this
  // first store the promise
  const postPromise = getPost(id);
  const commentsPromise = getPostComments(id);

  // this way it prevents waterfall
  // const [post, comments] = await Promise.all([postPromise, commentsPromise]);

  const post = await postPromise;

  return (
    <div className="mt-6 space-y-3">
      <h2 className="text-4xl">{post.title}</h2>
      <p>{post.body}</p>
      <hr />
      <Suspense fallback="<h1>Loading comments...</h1>">
        <Comments promise={commentsPromise} />
      </Suspense>
    </div>
  );
}
