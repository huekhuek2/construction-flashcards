import Deck from '@/components/Deck';
import { BookOpen } from 'lucide-react';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center bg-gray-50 text-gray-900">
      <header className="w-full bg-white border-b border-gray-200 py-6 px-4 md:px-8 shadow-sm">
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg text-white">
            <BookOpen size={24} />
          </div>
          <h1 className="text-xl md:text-2xl font-bold text-gray-800">
            건설 현장 일본어 용어
            <span className="block text-sm font-normal text-gray-500 mt-1">
              일본어 & 한국어
            </span>
          </h1>
        </div>
      </header>

      <div className="w-full max-w-4xl mx-auto px-4 py-8 flex-1 flex flex-col">
        <Deck />
      </div>

      <footer className="w-full py-6 text-center text-gray-400 text-sm border-t border-gray-200 bg-white">
        <p>© 2024 Construction Flashcards. Keep practicing for safety!</p>
      </footer>
    </main>
  );
}
