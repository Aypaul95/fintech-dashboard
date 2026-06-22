export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-20">
        <a href="#" className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-full bg-blue-600 text-white">
            🌐
          </div>

          <span className="text-xl font-extrabold text-blue-600">
            P-UP
          </span>
        </a>

        <ul className="hidden gap-10 md:flex">
          <li>
            <a href="#" className="text-sm font-medium hover:text-blue-600">
              Use Cases
            </a>
          </li>

          <li>
            <a href="#" className="text-sm font-medium hover:text-blue-600">
              About Us
            </a>
          </li>

          <li>
            <a href="#" className="text-sm font-medium hover:text-blue-600">
              Documentation
            </a>
          </li>
        </ul>

        <div className="flex items-center gap-3">
          <button className="rounded-lg border px-5 py-2 text-sm">
            Sign In
          </button>

          <button className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700">
            Register
          </button>
        </div>
      </div>
    </nav>
  );
}