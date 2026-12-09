import { ChessBoard } from '@/components/chess/ChessBoard';

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-neutral-100">
      <ChessBoard />
    </main>
  );
}