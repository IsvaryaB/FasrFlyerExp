// app/company/page.tsx
export default function CompanyPage() {
  const partners = [
    {
      name: "DHL",
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/dhl-AV4ayDl0xpSd0A0KRXyxk2J1yvQao4.jpg",
      hover: "hover:bg-yellow-50",
    },
    {
      name: "FedEx",
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/fedex-uiNB4rbUtjugmO6P40VxJ6cVc5w4Cs.jpg",
      hover: "hover:bg-purple-50",
    },
    {
      name: "UPS",
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ups-A1FcuUgHw5K24Ryl6I2tLJMErSYlGt.jpg",
      hover: "hover:bg-yellow-50",
    },
    {
      name: "TNT",
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/tnt-PH6OWlCA4aVQVwjPPZLMmtrln0RTdM.jpg",
      hover: "hover:bg-orange-50",
    },
    {
      name: "Aramex",
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/aramex-4dZ6CiTbvxebCjverAGCoUVK1jRFlb.jpg",
      hover: "hover:bg-red-50",
    },
    {
      name: "DPD",
      src: "/images/partners/dpd.jpg",
      hover: "hover:bg-red-50",
    },
    {
      name: "DPEX",
      src: "/images/partners/dpex.jpg",
      hover: "hover:bg-red-50",
    },
    {
      name: "Atlantic International Express",
      src: "/images/partners/atlantic.jpg",
      hover: "hover:bg-sky-50",
    },
  ]

  return (
    <main className="bg-gray-50 font-sans min-h-screen p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <header className="text-center mb-12 py-8 bg-white rounded-xl shadow-lg">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-ff-dark tracking-tight">
            <span className="text-ff-primary">FastFlyer</span> Global Partner Network
          </h1>
          <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
            Connecting you to the world with the industry's leading logistics experts.
          </p>
        </header>

        {/* Partner Grid Section */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {partners.map((p) => (
            <div
              key={p.name}
              className={`logo-card bg-white p-6 rounded-xl shadow-md border border-gray-100 flex flex-col justify-center items-center transition-colors ${p.hover}`}
            >
              <img
                src={p.src || "/placeholder.svg"}
                alt={`${p.name} logo`}
                className="w-full h-16 sm:h-20 object-contain"
              />
              <p className="mt-4 text-sm font-semibold text-gray-700 text-center">{p.name}</p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center pt-8 border-t border-gray-200">
          <p className="text-gray-500 text-sm">
            *The logos above are sourced from public Wikimedia repositories for design purposes.
          </p>
        </footer>
      </div>
    </main>
  )
}
