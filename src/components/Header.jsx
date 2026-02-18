export default function Header() {
  return (
    <header className="bg-stone-800 text-amber-50 py-6 px-4">
      <div className="max-w-4xl mx-auto">
        <h1
          className="text-3xl md:text-4xl tracking-tight"
          style={{ fontFamily: "'DM Serif Display', serif" }}
        >
          🌱 SeedCal
        </h1>
        <p className="text-amber-200/70 text-sm mt-1">
          Enter your zip code. Know exactly when to plant.
        </p>
      </div>
    </header>
  )
}
