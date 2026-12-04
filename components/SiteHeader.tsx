import Image from "next/image";
import Link from "next/link";

const SiteHeader = () => {
  const isSignedIn = false;
  const isLandingPage = true;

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
          className="h-12 w-auto"
          priority
        />
      </Link>

      {isLandingPage && (
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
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

      <div>
        <Link href="/signin">Sign in</Link>
      </div>
    </header>
  );
};

export default SiteHeader;