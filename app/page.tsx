import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto h-screen flex items-center justify-center">
      <Link href="/post">
        <button type="button" className="px-4 py-2 rounded bg-gray-800 text-gray-100">Post Page</button>
      </Link>
    </div>
  );
}
