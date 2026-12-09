import type { Metadata } from 'next';
import { PlayerCardsGallery } from '@/components/cards/PlayerCardsGallery';
import { PLAYER_CARDS_SEASON, PLAYER_CARDS_YEAR } from '@/lib/player-cards';

export const metadata: Metadata = {
  title: `Player Cards – RLÍS Replay ${PLAYER_CARDS_YEAR}`,
  description: `RLÍS Replay player cards for every player in Season ${PLAYER_CARDS_SEASON} of GR Verk deildin.`,
};

export default function PlayerCardsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Player Cards</h1>
        <p className="text-muted-foreground">
          RLÍS Replay {PLAYER_CARDS_YEAR}: a card for every player in Season {PLAYER_CARDS_SEASON} of GR Verk deildin.
          Tap a card to open it full size and download it.
        </p>
      </div>

      <PlayerCardsGallery />
    </div>
  );
}
