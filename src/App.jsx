import React from "react";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-700 via-purple-600 to-pink-500 flex items-center justify-center p-8">
      <div className="bg-white rounded-3xl shadow-2xl max-w-5xl w-full text-center px-16 py-20 space-y-16 animate-fadeIn">
        
        {/* Name + Navbar */}
        <h1 className="text-7xl font-extrabold text-gray-900 tracking-wide drop-shadow-md">
          Aqsa Shamshad
        </h1>
        <p className="text-xl font-semibold text-indigo-600 tracking-wider uppercase">
          About · Projects · Certificates · Contact
        </p>

        {/* Intro */}
        <div className="space-y-6">
          <h2 className="text-4xl font-bold text-gray-800">
            Hi, I’m Aqsa Shamshad 👩‍💻
          </h2>
          <p className="text-2xl text-gray-600 leading-relaxed">
            AI & Backend Developer | Django | Flask | AI Projects
          </p>
          <a
            href="https://github.com/r16050658-web"
            target="_blank"
            rel="noreferrer"
            className="inline-block bg-indigo-600 text-white px-10 py-4 rounded-2xl text-lg font-semibold shadow-xl hover:scale-105 hover:bg-indigo-700 transition-transform duration-300"
          >
            🌐 Visit My GitHub
          </a>
        </div>

        <hr className="border-gray-300" />

        {/* About Me */}
        <div className="space-y-6">
          <h2 className="text-4xl font-bold text-gray-800">About Me</h2>
          <p className="text-xl text-gray-600 leading-loose">
            I am a passionate AI and Backend Developer, currently pursuing BSCS 
            from Virtual University. I specialize in building intelligent systems 
            using <span className="font-semibold text-indigo-600">Python, Django, Flask</span>, 
            and AI technologies. My expertise includes OCR, Resume Analyzers, and Chatbots — 
            combining AI with professional web apps.
          </p>
        </div>

        <hr className="border-gray-300" />

        {/* Projects */}
        <div className="space-y-8">
          <h2 className="text-4xl font-bold text-gray-800">Projects</h2>
          <ul className="text-xl text-gray-600 space-y-4">
            <li>📄 <strong>SmartResume AI</strong> – AI-powered Resume Analyzer with Job Role Matching & Skill Gap Analysis.</li>
            <li>🤖 <strong>AI Chatbot</strong> – Conversational chatbot integrated into web apps.</li>
            <li>📝 <strong>OCR Document Analyzer</strong> – Extracting text from PDFs and images with AI.</li>
          </ul>
        </div>

        <hr className="border-gray-300" />

        {/* Certificates */}
        <div className="space-y-8">
          <h2 className="text-4xl font-bold text-gray-800">Certificates</h2>
          <ul className="text-xl text-gray-600 space-y-4">
            <li>🎓 IBM AI Engineering (Coursera Verified)</li>
            <li>🎓 Meta Back-End Developer (Coursera Verified)</li>
          </ul>
        </div>

        <hr className="border-gray-300" />

        {/* Contact */}
        <div className="space-y-6">
          <h2 className="text-4xl font-bold text-gray-800">Contact Me</h2>
          <p className="text-xl text-gray-600">
            📧 Email:{" "}
            <a href="mailto:r16050658@gmail.com" className="text-indigo-600 font-semibold">
              r16050658@gmail.com
            </a>
          </p>
          <p className="text-2xl text-indigo-700 font-bold">
            ✨ Open for Freelance Opportunities ✨
          </p>
        </div>

        <footer className="pt-10 border-t border-gray-200 text-gray-500 text-base">
          © 2025 Aqsa Shamshad | Made with ❤️ in Pakistan
        </footer>

      </div>
    </div>
  );
}

export default App;
