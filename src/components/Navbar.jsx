export default function Navbar() {
  return (
    <nav className="bg-gray-800 p-4 flex justify-between items-center shadow-md sticky top-0 z-50">
      <h1 className="text-xl font-bold">Aqsa Shamshad</h1>
      <div className="space-x-6">
        <a href="#about" className="hover:text-blue-400">About</a>
        <a href="#projects" className="hover:text-blue-400">Projects</a>
        <a href="#certificates" className="hover:text-blue-400">Certificates</a>
        <a href="#contact" className="hover:text-blue-400">Contact</a>
      </div>
    </nav>
  )
}
