import DeleteCommentAction from "@/actions/delete-comment-action";

export default function CommentList({
  id,
  author,
  comment,
  canDelete,
  slug,
}: {
  id: string;
  author: string;
  comment: string;
  canDelete: boolean;
  slug: string;
}) {
  const deleteAction = DeleteCommentAction.bind(null, id, slug);

  return (
    <article className="bg-white text-black p-4 grid-rows-[auto_1fr_auto] drop-shadow-md rounded-sm">
      <p>{author}</p>
      <p>{comment}</p>
      {canDelete && (
        <form action={deleteAction}>
          <button type="submit">Delete</button>
        </form>
      )}
    </article>
  );
}
