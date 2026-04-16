import Image from "next/image";
import Link from "next/link";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { SearchInput } from "./search-input";
import { AuthButton } from "@/modules/auth/ui/components/auth-button";

export function HomeNavbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-white flex items-center px-2 pr-5 z-50">
      <div className="flex items-center gap-4 w-full">
        <div className="flex items-center shrink-0">
          <SidebarTrigger />
          <Link href={"/"}>
            <div className="p-4 flex items-center gap-1">
              <Image src={"/youtube.png"} width={150} height={150} alt="youtube.com" />
            </div>
          </Link>
        </div>
        <div className="flex-1 flex justify-center max-w-180 mx-auto">
          <SearchInput />
        </div>
        <div className="shrink-0 items-center flex gap-4">
          <AuthButton />
        </div>
      </div>
    </nav>
  )
}

