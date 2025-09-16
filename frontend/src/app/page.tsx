import Image from "next/image";
import Signup from "./components/SignUp";
import LivenessCapture from "./components/Liveness";

export default function Home() {
  return (
    <div className="flex w-full h-screen flex-col items-center justify-center gap-8">
      <Signup />
      <LivenessCapture />
    </div>
  );
}
