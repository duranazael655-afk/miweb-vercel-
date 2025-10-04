import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <div className="bg-background text-secondary min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <section className="text-center py-20">
          <h1 className="text-4xl font-bold text-primary">Bienvenido a Mi Agencia</h1>
          <p className="mt-4 text-lg">Tu socio estratégico en soluciones digitales.</p>
        </section>

        <section id="servicios" className="py-20 bg-gray-100">
          <h2 className="text-2xl font-semibold text-center mb-10">Nuestros Servicios</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto px-4">
            <div className="p-6 border rounded-lg shadow">Consultoría</div>
            <div className="p-6 border rounded-lg shadow">Desarrollo Web</div>
            <div className="p-6 border rounded-lg shadow">Marketing Digital</div>
          </div>
        </section>

        <section id="contacto" className="py-20">
          <h2 className="text-2xl font-semibold text-center mb-6">Contáctanos</h2>
          <form className="max-w-xl mx-auto space-y-4">
            <input type="text" placeholder="Nombre" className="w-full p-2 border rounded" />
            <input type="email" placeholder="Correo" className="w-full p-2 border rounded" />
            <textarea placeholder="Mensaje" className="w-full p-2 border rounded" rows="4"></textarea>
            <button type="submit" className="bg-primary text-white px-6 py-2 rounded">Enviar</button>
          </form>
        </section>
      </main>
      <Footer />
    </div>
  )
}