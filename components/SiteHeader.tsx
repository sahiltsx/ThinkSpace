import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import { OrganizationSwitcher, Show, SignInButton, SignUpButton, useAuth, UserButton } from "@clerk/nextjs";
import { usePathname } from "next/navigation";
import PlanButton from "./PlanButton";

const SiteHeader = () => {

  const pathname=usePathname();
  const {isSignedIn} = useAuth();
  const isLandingPage = pathname ==="/"

  return (
    <header className="fixed inset-x-0 top-0 z-20 flex items-center justify-between border-b border-white/6 bg-background/70 px-4 backdrop-blur-md md:px-8">
      <Link
        href={isSignedIn && !isLandingPage ? "/dashboard" : "/"}
        className="flex items-center"
      >
        <Image
          src="/ThinkSpaceLogo.png"
          alt="ThinkSpace"
          width={800}
          height={700}
          className="h-14 w-auto"
          priority
        />
      </Link>

      {isLandingPage && (
        <nav className="hidden items-center gap-8 text-muted-foreground md:flex">
          <Link href="#product" className="transition-colors hover:text-foreground">
            Product
          </Link>
          <Link href="#how-it-works" className="transition-colors hover:text-foreground">
            How it works
          </Link>
          <Link href="#pricing" className="transition-colors hover:text-foreground">
            Pricing
          </Link>
        </nav>
      )}

      <div className="flex items-center gap-4">
        <Show when="signed-out">
          <SignInButton mode="modal">
          <Button variant="ghost" >
             Sign in
          </Button>
          </SignInButton>

          <SignUpButton mode="modal">
              <Button size="sm">Get started</Button>
          </SignUpButton>
        </Show>

        <Show when="signed-in">
          <OrganizationSwitcher 
          afterCreateOrganizationUrl='/dashboard'
          afterSelectOrganizationUrl='/dashboard'
          />
           {isLandingPage ? (
            <Button asChild>
              <Link href="/dashboard">
                  Dashboard
              </Link>
            </Button>
           ):(
           <PlanButton/>
           )}

           <UserButton/>
        </Show>
      </div>
    </header>
  );
};

export default SiteHeader;