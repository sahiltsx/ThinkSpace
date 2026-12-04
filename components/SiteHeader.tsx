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
          className="h-14 w-auto"
          priority
        />
      </Link>
    </header>
  );
};

export default SiteHeader;