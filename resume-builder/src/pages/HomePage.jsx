import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Facebook, Twitter, Linkedin, Github } from 'lucide-react';

function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 flex flex-col">
      
      {/* Header / Navigation Bar */}
      <header className="flex items-center justify-between px-8 py-6 border-b border-white/10 bg-white/5 backdrop-blur-lg sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="bg-white p-2 rounded-lg">
            <FileText className="w-6 h-6 text-purple-600" />
          </div>
          <h1 className="text-white text-2xl font-bold">ResumeBuilder</h1>
        </div>
        
        <nav className="flex items-center gap-8">
          {/*<a href="#features" className="text-white hover:text-purple-300 transition">Features</a>
          <a href="#how-it-works" className="text-white hover:text-purple-300 transition">How It Works</a>
          <a href="#templates" className="text-white hover:text-purple-300 transition">Templates</a>*/}

          <button
            onClick={() => navigate('/login')}
            className="text-white hover:text-purple-300 transition font-medium"
          >
            Sign In
          </button>

          <button
            onClick={() => navigate('/signup')}
            className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-2 rounded-lg font-semibold hover:from-pink-600 hover:to-purple-600 transition shadow-lg"
          >
            Get Started
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="flex-grow text-center px-8 py-20">
        <h1 className="text-7xl font-bold text-white mb-6">
          Build Your Perfect Resume
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">
            In Minutes
          </span>
        </h1>
        
        <p className="text-purple-200 text-xl max-w-3xl mx-auto mb-12">
          Create professional, ATS-friendly resumes with real-time preview. Stand out
          from the crowd with our intelligent resume builder.
        </p>

        <div className="flex gap-4 justify-center">
          <button
            onClick={() => navigate('/signup')}
            className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-pink-600 hover:to-purple-600 transition shadow-xl"
          >
            Create Resume Now
          </button>
          {/*<button className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white/20 transition border border-white/20">
            View Templates
          </button>*/}
        </div>
      </main>

      {/* Features Section */}
      {/*<section id="features" className="py-20 px-8">
        <h2 className="text-5xl font-bold text-white text-center mb-4">
          Powerful Features
        </h2>
        <p className="text-purple-200 text-center mb-16">
          Everything you need to create a standout resume
        </p>
      </section>*/}

      {/* Footer */}
      <footer className="bg-white/10 border-t border-white/20 backdrop-blur-md py-8 px-8 text-center">
        <div className="flex justify-center gap-6 mb-4">
          <a href="#" className="text-white hover:text-purple-300"><Facebook className="w-5 h-5" /></a>
          <a href="#" className="text-white hover:text-purple-300"><Twitter className="w-5 h-5" /></a>
          <a href="#" className="text-white hover:text-purple-300"><Linkedin className="w-5 h-5" /></a>
          <a href="#" className="text-white hover:text-purple-300"><Github className="w-5 h-5" /></a>
        </div>

        <p className="text-purple-200 text-sm">
          © {new Date().getFullYear()} ResumeBuilder. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default HomePage;
