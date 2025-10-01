import Image from "next/image"

export default function HomePage() {
  return (
    <section
      className="relative h-screen flex items-center justify-center text-center bg-cover bg-center"
      style={{
        backgroundImage: "url('/khan.jpg')", // 👈 Background image from public folder
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>

      {/* Content */}
      <div className="relative z-10">
        {/* Profile Image */}
        <Image
          src="/khan.jpg" // 👈 Image from public folder
          alt="Intazar Khan"
          width={160} // 40 * 4 (rem → px)
          height={160}
          className="w-40 h-40 mx-auto rounded-full border-4 border-green-600 shadow-lg mb-6 object-cover"
          priority
        />

        {/* Name Banner */}
        <h1 className="inline-block bg-green-700 text-white text-5xl md:text-6xl font-extrabold px-6 py-3 rounded-lg shadow-lg mb-6">
          Intazar Khan
        </h1>

        {/* Subtitle */}
        <p className="text-xl text-gray-200 mb-8">
          Developer | Creative Problem Solver | Technology Enthusiast
        </p>

        {/* Button */}
        <a
          href="/portfolio"
          className="bg-green-600 text-white px-8 py-3 rounded-lg shadow hover:bg-green-700 transition"
        >
          View My Work
        </a>
      </div>
    </section>
  )
}
