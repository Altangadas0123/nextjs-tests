import { PieceData } from './types';

const PIECE_SYMBOLS: Record<string, string> = {
  wp: '♙', wr: '♖', wn: '♘', wb: '♗', wq: '♕', wk: '♔',
  bp: '♟', br: '♜', bn: '♞', bb: '♝', bq: '♛', bk: '♚',
};

interface PieceProps {
  piece: PieceData;
}

export const Piece = ({ piece }: PieceProps) => {
  const symbol = PIECE_SYMBOLS[`${piece.color}${piece.type}`];

  return (
    <span className="text-3xl select-none cursor-pointer leading-none">
      {symbol}
    </span>
  );
};