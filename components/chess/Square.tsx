import { Piece } from './Piece';
import { PieceData } from './types';

interface SquareProps {
  isDark: boolean;
  piece: PieceData | null;
  coordinate: string; // Жишээ нь: "e4"
  onClick?: () => void;
}

export const Square = ({ isDark, piece, coordinate, onClick }: SquareProps) => {
  return (
    <div
      onClick={onClick}
      className={`relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 ${
        isDark ? 'bg-emerald-700 text-emerald-100' : 'bg-emerald-100 text-emerald-800'
      }`}
    >
      {/* Нүдний нэрийг жижигхэн харуулах (туршихад амар) */}
      <span className="absolute top-0.5 left-1 text-[9px] opacity-60">
        {coordinate}
      </span>

      {/* Хэрэв энэ нүдэнд дүрс байвал зурна */}
      {piece && <Piece piece={piece} />}
    </div>
  );
};