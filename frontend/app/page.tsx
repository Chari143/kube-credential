import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="text-center py-16 w-full min-h-screen bg-white">
      <h2 className="text-4xl font-bold text-gray-900 mb-8">
        Kube Credentials
      </h2>
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto px-6">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <Link
            href="/issue"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            Issue Credentials
          </Link>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-md">
          <Link
            href="/verify"
            className="inline-block bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            Verify Credentials
          </Link>
        </div>
      </div>
    </div>
  );
}
