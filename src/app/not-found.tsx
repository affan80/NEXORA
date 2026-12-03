import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="mono mb-6">404</p>
        <h1 className="display h-xl">Lost in<br /><span className="serif lowercase text-ember">the lab.</span></h1>
        <Link href="/" className="btn btn-solid mt-10 text-lg">Back home →</Link>
      </div>
    </section>
  );
}
