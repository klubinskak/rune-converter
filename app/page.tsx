import Image from "next/image";
import Converter from "./converter";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Converter />
    </div>
  );
}
