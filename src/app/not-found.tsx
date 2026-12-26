import Link from "next/link";
import Image from "next/image";
import Nav from "@/components/chrome/Nav";
import { Arrow } from "@/components/ui/Signal";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main" className="missing-page">
        <div className="ml-wrap">
          <p>404 · Page not found</p>
          <h1>This train doesn’t stop here.</h1>
          <div className="missed-links">
            <Link href="/work">
              View work <Arrow icon="right" />
            </Link>
            <Link href="/">Back home</Link>
          </div>
          <div className="missed-track" aria-hidden="true">
            <Image
              src="/manila/cars.png"
              width={326}
              height={40}
              alt=""
              unoptimized
            />
          </div>
        </div>
      </main>
    </>
  );
}
