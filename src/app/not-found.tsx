import Link from "next/link";

export default function RootNotFound() {
  return (
    <div className="grid min-h-svh place-items-center gap-4 px-6 text-center">
      <p className="font-heading text-6xl text-primary">404</p>
      <Link href="/" className="text-sm underline-offset-4 hover:underline">
        Navela Admin
      </Link>
    </div>
  );
}
