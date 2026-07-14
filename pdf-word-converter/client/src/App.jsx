import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import PdfToWord from './pages/PdfToWord.jsx';
import WordToPdf from './pages/WordToPdf.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { HistoryProvider } from './context/HistoryContext.jsx';
import { ToastProvider } from './context/ToastContext.jsx';

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <HistoryProvider>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/pdf-to-word" element={<PdfToWord />} />
                <Route path="/word-to-pdf" element={<WordToPdf />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route
                  path="*"
                  element={
                    <div className="max-w-xl mx-auto px-4 py-24 text-center">
                      <p className="font-display font-bold text-3xl text-ink-900 dark:text-white mb-2">
                        404
                      </p>
                      <p className="text-ink-500 dark:text-ink-400">
                        We couldn't find the page you're looking for.
                      </p>
                    </div>
                  }
                />
              </Routes>
            </main>
            <Footer />
          </div>
        </HistoryProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
