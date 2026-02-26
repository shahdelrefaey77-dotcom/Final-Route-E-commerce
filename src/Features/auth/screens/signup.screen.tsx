import SignupHero from "@/Features/auth/components/signup/SignupHero";
import SignupForm from "@/Features/auth/components/signup/SignupForm";

export default function Signuppage() {
  return (
    <div className="bg-white">

      {/* المحتوى كله */}
<div className="max-w-7xl mx-auto grid lg:grid-cols-[2fr_3fr] px-6 pt-24 pb-16 gap-16">

        {/* LEFT */}
        <div className="hidden lg:flex justify-start">
          <SignupHero />
        </div>

        {/* RIGHT */}
        <div className="flex justify-center">
          <SignupForm />
        </div>

      </div>

    </div>
  );
}


