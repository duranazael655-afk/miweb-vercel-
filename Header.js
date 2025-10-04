export default function Header() {
  return (
    <header className="bg-primary text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Mi Agencia</h1>
      <nav>
        <ul className="flex space-x-4">
          <li><a href="/" className="hover:underline">Inicio</a></li>
          <li><a href="#servicios" className="hover:underline">Servicios</a></li>
          <li><a href="#contacto" className="hover:underline">Contacto</a></li>
        </ul>
      </nav>
    </header>
  )
}