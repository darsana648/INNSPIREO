import Link from "next/link";

import Arrow from "@/components/ui/Arrow";

export default function NotFound() {
  return (
    <section className="flex min-h-screen items-center justify-center py-40">
      <div className="shell text-center">
        <span className="script block text-[clamp(4rem,14vw,10rem)] leading-none">
          404
        </span>
        <h1 className="mt-6 text-2xl md:text-3xl">Page Not Found</h1>
        <p className="mx-auto mt-6 max-w-md text-[0.95rem] leading-[1.85] text-body/80">
          The page you were looking for has moved or never existed. Let us take you
          back to the front door.
        </p>
        <div className="mt-10 flex justify-center">
          <Link href="/" className="btn btn--solid">
            <span>Back Home</span>
            <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
