import LoginHero from "@/Features/auth/components/login/LoginHero";
import LoginForm from "@/Features/auth/components/login/LoginForm";

export default function LoginScreen() {
  return (
   <>
   <div className="container py-16 mx-auto px-4">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 item-center max-w-7xl mx-auto ">
        <LoginHero/>
        <LoginForm/>

    </div>
   </div>
   </>
  );
}
