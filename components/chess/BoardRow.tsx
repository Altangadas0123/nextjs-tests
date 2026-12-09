import { Square } from './Square';
import { PieceData } from './types';

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

interface BoardRowProps {
  rowIndex: number; // 0-ээс 7 хүртэл
  rowPieces: (PieceData | null)[];
  onSquareClick: (coord: string) => void;
}

export const BoardRow = ({ rowIndex, rowPieces, onSquareClick }: BoardRowProps) => {
  const rank = 8 - rowIndex; // Дээрээсээ 8, 7, 6... 1 гэж дугаарлана

  return (
    <div className="flex">
      {rowPieces.map((piece, colIndex) => {
        const isDark = (rowIndex + colIndex) % 2 === 1;
        const coordinate = `${FILES[colIndex]}${rank}`;

        return (
          <Square
            key={coordinate}
            isDark={isDark}
            piece={piece}
            coordinate={coordinate}
            onClick={() => onSquareClick(coordinate)}
          />
        );
      })}
    </div>
  );
};