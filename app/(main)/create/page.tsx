import Form from "./form";

export default function CreatePostPage() {
  return (
    <main className="page-size flex-1 p-6 bg-amber-500">
      <h1 className="text-2xl font-bold text-white text-center">Create a post</h1>
      <Form />
    </main>
  )
}