import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function PropertyNotFound() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-[80vh] items-center">
        <div className="wrap py-32 text-center">
          <p className="eyebrow">Error 404</p>
          <h1 className="mt-4 font-serif text-5xl font-semibold md:text-7xl">Property not found</h1>
          <p className="mx-auto mt-5 max-w-md text-muted">
            The property you&rsquo;re looking for doesn&rsquo;t exist or has been removed.
          </p>
          <Link href="/properties" className="btn btn-primary mt-9">
            View all properties
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
