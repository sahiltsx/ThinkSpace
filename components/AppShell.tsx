"use client"

import { usePathname } from "next/navigation"
import SiteHeader from "./SiteHeader";

const AppShell = ({children}:{children:React.ReactNode}) => {
    const path=usePathname();
    const isFullScreenRoute= path?.startsWith("/workspace/") || path?.startsWith("/shared/")

    if(isFullScreenRoute){
        return <>{children}</>
    }

  return (
    <>
     <SiteHeader/>
    <div className="flex flex-1 flex-col pt-18">{children}</div>
    </>
  )
}

export default AppShell
