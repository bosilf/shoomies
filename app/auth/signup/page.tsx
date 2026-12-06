import SignUpForm from "./form";

export default function SignUpPage() {

  return (
    <div className="p-10 font-afacad h-full flex-1 gap-4 flex flex-col bg-white">
      
      <h1 className="text-center font-medium text-black text-4xl">Sign Up</h1>
      <p className="text-black">By continuing, you agree to our User Agreement and acknowledge that you understand the Privacy Policy.</p>
      <SignUpForm />
    </div>
  )
}