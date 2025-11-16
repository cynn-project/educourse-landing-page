import React, { useState } from "react";
import emailjs from "emailjs-com";

function App() {
  // Contact Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const serviceID = "service_0001";
    const templateID = "template_vqnh47o";
    const publicKey = "vrP8Ms_59e1dTGNUI";

    emailjs
      .send(serviceID, templateID, formData, publicKey)
      .then(() => {
        setStatus("Pesan berhasil dikirim!");
        setFormData({ name: "", email: "", message: "" });
      })
      .catch(() => {
        setStatus("Gagal mengirim pesan. Coba lagi ya.");
      });
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      {/* --- HEADER ---- */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="w-full mx-auto px-4 py-3 flex justify-between items-center">

          {/* ---- LOGO ---- */}
          <div className="flex items-center space-x-2">
            <img
              src="https://s3.ap-southeast-1.amazonaws.com/educourse.id/educoursetraction_icon/High_Res_Trans_Logo_Educourse.id.png"
              alt="Logo"
              className="h-12 w-auto object-contain"
            />
          </div>

          {/* ---- Desktop Nav ---- */}
          <nav className="hidden md:flex space-x-6 text-sm font-medium">
            <a href="#home" className="text-gray-600 hover:text-blue-500 transition">Home</a>
            <a href="#about" className="text-gray-600 hover:text-blue-500 transition">About</a>
            <a href="#services" className="text-gray-600 hover:text-blue-500 transition">Services</a>
            <a href="#contact" className="text-gray-600 hover:text-blue-500 transition">Contact</a>
          </nav>

          {/* ---- Mobile Nav ---- */}
          <nav className="flex md:hidden space-x-3 text-sm font-medium">
            <a href="#home" className="text-gray-600 hover:text-blue-500 transition">Home</a>
            <a href="#about" className="text-gray-600 hover:text-blue-500 transition">About</a>
            <a href="#contact" className="text-gray-600 hover:text-blue-500 transition">Contact</a>
          </nav>
        </div>
      </header>

      {/* --- HERO ---- */}
      <section id="home" className="bg-green-500 text-white py-16">
        <div className="w-full mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4 drop-shadow-lg">
            Selamat Datang di Educourse
          </h2>
          <p className="text-lg max-w-2xl mx-auto">
            Belajar jadi lebih mudah, cepat, dan menyenangkan!
          </p>
        </div>
      </section>

      {/* --- ABOUT --- */}
      <section id="about" className="py-16 bg-white">
        <div className="w-full mx-auto px-4">
          <h3 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Tentang Kami
          </h3>

          <p className="max-w-3xl mx-auto text-center mb-10 text-gray-600 leading-relaxed">
            Educourse.id adalah platform edukasi yang dirancang untuk membantu
            pelajar dan profesional dalam mempelajari berbagai skill dengan
            pendekatan yang mudah dipahami. Fokus kami adalah membuat pengalaman
            belajar menjadi lebih menyenangkan dan tetap efektif.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="text-center p-6 rounded-xl hover:shadow-lg transition bg-amber-100">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-500 text-3xl">💡</span>
              </div>
              <h4 className="text-xl font-semibold mb-2 text-gray-800">Simple</h4>
              <p className="text-gray-600">
                EduCourse hadir dengan antarmuka yang sederhana dan intuitif, membuat proses belajar menjadi mudah dimengerti oleh siapa saja.
              </p>
            </div>

            {/* Card 2 */}
            <div className="text-center p-6 rounded-xl hover:shadow-lg transition bg-amber-100">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-green-500 text-3xl">📘</span>
              </div>
              <h4 className="text-xl font-semibold mb-2 text-gray-800">Quality</h4>
              <p className="text-gray-600">
                EduCourse menyediakan konten pembelajaran berkualitas tinggi, didukung metode yang tepat, sehingga belajar lebih efektif dan menyenangkan.
              </p>
            </div>

            {/* Card 3 */}
            <div className="text-center p-6 rounded-xl hover:shadow-lg transition bg-amber-100">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-purple-500 text-3xl">⚡</span>
              </div>
              <h4 className="text-xl font-semibold mb-2 text-gray-800">Easy</h4>
              <p className="text-gray-600">
                EduCourse membuat belajar menjadi lebih mudah dan fleksibel. Materi dapat diakses kapan saja dan di mana saja.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---- SERVICES ---- */}
      <section id="services" className="py-15 bg-amber-300 text-white">
        <div className="w-full mx-auto px-4 text-center">
          <h3 className="text-4xl font-bold mb-6">Layanan Kami</h3>

          <p className="max-w-2xl mx-auto mb-10">
            Kami menyediakan berbagai layanan edukasi serta media pembelajaran
            yang dapat membantu meningkatkan kemampuan Anda.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-6 bg-white text-gray-800 rounded-xl shadow">
              <h4 className="text-xl font-semibold mb-2 text-gray-800">Kelas Online</h4>
              <p className="text-gray-600">Belajar materi akademik dan non-akademik dengan fleksibel.</p>
            </div>

            <div className="p-6 bg-white text-gray-800 rounded-xl shadow">
              <h4 className="text-xl font-semibold mb-2 text-gray-800">Bimbingan Privat</h4>
              <p className="text-gray-600">Program privat untuk membantu siswa memahami materi dengan mudah.</p>
            </div>

            <div className="p-6 bg-white text-gray-800 rounded-xl shadow">
              <h4 className="text-xl font-semibold mb-2 text-gray-800">Konsultasi Edukasi</h4>
              <p className="text-gray-600">Arahkan studi dan kariermu bersama tim ahli Educourse.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- CONTACT --- */}
      <section id="contact" className="py-16 bg-white">
        <h3 className="text-3xl font-bold text-center mb-6 text-gray-800">Hubungi Kami</h3>

      <p className="text-center max-w-2xl mx-auto text-gray-600 mb-10">
        Ada pertanyaan atau ingin bekerja sama? Kirimkan pesan melalui email
        menggunakan form di bawah ini.
      </p>

      <div className="max-w-xl mx-auto bg-amber-100 p-6 rounded-xl shadow-md">
        <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-lg shadow-inner">
        <input
          type="text"
          name="name"
          placeholder="Nama Anda"
          value={formData.name}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-green-400"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Anda"
          value={formData.email}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-green-400"
          required
        />

        <textarea
          name="message"
          rows="4"
          placeholder="Pesan Anda"
          value={formData.message}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-green-400"
          required
        />

        <button
          type="submit"
          className="w-full bg-green-500 hover:bg-green-600 text-white p-3 rounded-lg font-semibold transition"
        >
          Kirim Pesan
        </button>

        {status && (
          <p className="text-center text-sm text-gray-600 mt-2">{status}</p>
        )}
      </form>
    </div>
  </section>

      {/* --- FOOTER --- */}
      <footer className="bg-green-500 text-white py-6">
        <div className="w-full mx-auto px-4 text-center">
          <p className="text-sm">
            © 2025 Educourse — All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
