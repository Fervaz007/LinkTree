"use client";

import { Button } from "@/components/ui/button";
import { toast } from "sonner"

export default function Home() {
  return (
    <div>
      <Button onClick={() =>
         {toast.success("User created",
          {description: "The user Ferva07 was created", 
          action: {label: "undo", onClick:() => {console.log("Delete change")}}, 
          duration: 3000,})}}
         >Open main app</Button>
    </div>
  );
}
