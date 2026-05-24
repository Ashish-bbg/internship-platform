import Image from "next/image";

export default function Home() {
  return (
    <section className="relative h-screen w-full">
      <Image
        src="/images/homePage.png"
        alt="Home page photo"
        fill
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/50"></div>

      <div className="absolute inset-0 flex items-center">
        <div className="max-w-2xl px-10 text-white">
          <h1 className="text-6xl font-bold leading-tight">
            Complete Real-World Internships
          </h1>

          <h2 className="text-xl text-gray-200 mt-6">
            Build Projects, Submit Assignments & Earn Verified Certificates
          </h2>

          <div className="flex gap-4 mt-8">
            <button className="bg-white text-black px-6 py-3 rounded-lg font-medium hover:bg-gray-200 transition">
              Explore Internships
            </button>

            <button className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black transition">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
