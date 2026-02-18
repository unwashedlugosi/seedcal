export default function Footer() {
  return (
    <footer className="bg-stone-800 text-stone-400 py-8 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-sm mb-3">
          SeedCal is free to use. If it helped you plan your garden, consider buying us a coffee.
        </p>
        <a
          href="https://ko-fi.com/seedcal"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-500 text-stone-900 rounded-full font-semibold text-sm hover:bg-amber-400 transition-colors"
        >
          ☕ Buy us a coffee
        </a>
        <p className="text-xs text-stone-500 mt-4">
          Frost dates are approximate averages based on USDA Hardiness Zones. Always check local conditions.
        </p>
        <p className="text-xs text-stone-600 mt-1">
          © {new Date().getFullYear()} SeedCal
        </p>
      </div>
    </footer>
  )
}
