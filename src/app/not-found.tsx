import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-void px-6">
      <p className="text-[10px] font-accent font-medium tracking-[0.4em] uppercase text-gold mb-4">
        404 Error
      </p>
      <h1 className="font-heading text-5xl md:text-7xl font-light text-silk text-center">
        Page Not Found
      </h1>
      <p className="mt-4 text-mist text-sm md:text-base max-w-md text-center">
        The property you&apos;re looking for may have been acquired. Let us help
        you find your next extraordinary residence.
      </p>
      <div className="mt-8">
        <Link href="/">
          <Button variant="primary" size="lg">
            Return Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
