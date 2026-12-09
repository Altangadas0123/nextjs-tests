'use client';

import { useState } from 'react';
import { BoardRow } from './BoardRow';
import { PieceData } from './types';

// Анхны өрөлт (8x8 массив)
const INITIAL_BOARD: (PieceData | null)[][] = [
  [
    { type: 'r', color: 'b' }, { type: 'n', color: 'b' }, { type: 'b', color: 'b' }, { type: 'q', color: 'b' },
    { type: 'k', color: 'b' }, { type: 'b', color: 'b' }, { type: 'n', color: 'b' }, { type: 'r', color: 'b' },
  ],
  Array(8).fill({ type: 'p', color: 'b' }),
  Array(8).fill(null),
  Array(8).fill(null),
  Array(8).fill(null),
  Array(8).fill(null),
  Array(8).fill({ type: 'p', color: 'w' }),
  [
    { type: 'r', color: 'w' }, { type: 'n', color: 'w' }, { type: 'b', color: 'w' }, { type: 'q', color: 'w' },
    { type: 'k', color: 'w' }, { type: 'b', color: 'w' }, { type: 'n', color: 'w' }, { type: 'r', color: 'w' },
  ],
];

export const ChessBoard = () => {
  const [board] = useState(INITIAL_BOARD);
  const [selected, setSelected] = useState<string | null>(null);

  const handleSquareClick = (coord: string) => {
    setSelected(coord);
    console.log('Дарсан нүд:', coord);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="border-4 border-emerald-900 rounded-md overflow-hidden shadow-lg">
        {board.map((rowPieces, rowIndex) => (
          <BoardRow
            key={rowIndex}
            rowIndex={rowIndex}
            rowPieces={rowPieces}
            onSquareClick={handleSquareClick}
          />
        ))}
      </div>
      <p className="text-sm text-neutral-600">
        Сонгосон нүд: <span className="font-bold">{selected || 'Байхгүй'}</span>
      </p>
    </div>
  );
};