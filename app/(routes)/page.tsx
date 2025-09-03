import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Navbar } from "./components/Navbar";
import { Logo } from "@/components/Shared";

export default function Home() {
  return (
    <div>
      <Button>Open main app</Button>
      <Navbar />
      <Logo />
    </div>
  );
}
