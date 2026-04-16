import { Button } from "@/components/ui/button";
import { UserCircleIcon, Dot } from "lucide-react";

export function AuthButton() {
  return (
    <Button variant={"outline"} className="border font-semibold text-blue-500 hover:text-blue-600 px-3 py-5 rounded-full">
      <UserCircleIcon className="size-7" />
      Sign in
    </Button>
  )
}
