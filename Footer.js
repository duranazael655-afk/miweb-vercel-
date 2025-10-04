export default function Footer() {
  return (
    <footer className="bg-secondary text-white p-6 text-center">
      <p>&copy; 2025 Mi Agencia. Todos los derechos reservados.</p>
      <a 
        href="https://wa.me/573144103766" 
        target="_blank" 
        rel="noopener noreferrer"
        className="inline-block mt-4 bg-green-500 px-4 py-2 rounded text-white hover:bg-green-600"
      >
        Escríbenos por WhatsApp
      </a>
    </footer>
  )
}