'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { RL_TEAM_NAMES } from '@/lib/scoring/constants';
import { PLAYER_CARDS, playerCardSrc } from '@/lib/player-cards';

const ALL = 'all';

export function PlayerCardsGallery() {
  const [team, setTeam] = useState<string>(ALL);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const teams = useMemo(
    () => Array.from(new Set(PLAYER_CARDS.map((c) => c.team))).sort((a, b) =>
      (RL_TEAM_NAMES[a] ?? a).localeCompare(RL_TEAM_NAMES[b] ?? b, 'is')),
    []
  );

  const cards = useMemo(
    () => (team === ALL ? PLAYER_CARDS : PLAYER_CARDS.filter((c) => c.team === team)),
    [team]
  );

  const open = openIndex !== null ? cards[openIndex] : null;

  const step = useCallback(
    (delta: number) =>
      setOpenIndex((i) => (i === null ? i : (i + delta + cards.length) % cards.length)),
    [cards.length]
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openIndex, step]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          variant={team === ALL ? 'default' : 'outline'}
          onClick={() => setTeam(ALL)}
        >
          All teams
        </Button>
        {teams.map((t) => (
          <Button
            key={t}
            size="sm"
            variant={team === t ? 'default' : 'outline'}
            onClick={() => setTeam(t)}
            className="gap-2"
          >
            <Image src={`/Teams/${t}.png`} alt="" width={18} height={18} className="rounded" />
            {RL_TEAM_NAMES[t] ?? t}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {cards.map((card, i) => (
          <button
            key={card.slug}
            type="button"
            onClick={() => setOpenIndex(i)}
            className="group text-left rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <div className="relative aspect-[9/16] overflow-hidden rounded-lg border bg-muted shadow-sm transition group-hover:-translate-y-1 group-hover:shadow-lg">
              <Image
                src={playerCardSrc(card.slug)}
                alt={`${card.name} – ${card.heroValue} ${card.heroLabel.toLowerCase()}`}
                fill
                sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="mt-2 flex items-center gap-2">
              <Image src={`/Teams/${card.team}.png`} alt="" width={20} height={20} className="rounded shrink-0" />
              <span className="font-medium truncate">{card.name}</span>
            </div>
          </button>
        ))}
      </div>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpenIndex(null)}>
        <DialogContent className="max-w-[min(92vw,460px)] p-4 gap-3">
          {open && (
            <>
              <div className="pr-8">
                <DialogTitle>{open.name}</DialogTitle>
                <DialogDescription>
                  {RL_TEAM_NAMES[open.team] ?? open.team} · {open.playstyle}
                </DialogDescription>
              </div>
              <div className="relative mx-auto aspect-[9/16] w-full max-h-[70vh] overflow-hidden rounded-md">
                <Image
                  src={playerCardSrc(open.slug)}
                  alt={`${open.name} player card`}
                  fill
                  sizes="460px"
                  className="object-contain"
                  priority
                />
              </div>
              <div className="flex items-center justify-between gap-2">
                <Button variant="outline" size="icon" onClick={() => step(-1)} aria-label="Previous card">
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button asChild>
                  <a href={playerCardSrc(open.slug)} download={`rlis-replay-${open.slug}.png`}>
                    <Download className="mr-2 h-4 w-4" />
                    Download
                  </a>
                </Button>
                <Button variant="outline" size="icon" onClick={() => step(1)} aria-label="Next card">
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
