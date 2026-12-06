import AddCommentAction from "@/actions/add-comment-action";

export default function CommentForm({
  postId,
  slug,
}: {
  postId: string;
  slug: string;
}) {
  const action = AddCommentAction.bind(null, postId, slug);

  return (
    <form className="p-4 grid grid-cols-1 gap-2" action={action}>
      <label htmlFor="comment" className="col-span-full">
        Add a comment:
      </label>
      <textarea
        id="comment"
        className="border border-gray-300 rounded-sm p-2 col-span-full"
        name="content"
        rows={4}
        required
      />
      <button
        className="cursor-pointer bg-blue-500 text-white p-2 rounded-sm"
        type="submit"
      >
        Submit
      </button>
    </form>
  );
}