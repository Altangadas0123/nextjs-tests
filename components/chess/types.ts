export type PieceType = 'p' | 'r' | 'n' | 'b' | 'q' | 'k'; // pawn, rook, knight, bishop, queen, king
export type PieceColor = 'w' | 'b'; // white, black

export interface PieceData {
  type: PieceType;
  color: PieceColor;
}