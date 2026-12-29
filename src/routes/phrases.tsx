import { t } from "@/lib/i18n";
import { Clock, Coffee, Hand, Heart, LifeBuoy, Lightbulb, MapPin, MessagesSquare, Smile, ThumbsUp, type LucideIcon } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { expressionsInTheme, themes } from "@/data/expressions";
import { ChoiceList } from "@/components/choices";
import { ListenButton } from "@/components/listen";
import { Button } from "@/components/ui/button";
import { buildPhraseQuestions, type Question } from "@/lib/quiz";
import { useHydrated, useProgress, useLearner } from "@/lib/progress";

type PhraseSearch = { theme?: string };

export const Route = createFileRoute("/phrases")({
  validateSearch: (search: Record<string, unknown>): PhraseSearch =>
    typeof search.theme === "string" && search.theme ? { theme: search.theme } : {},
  component: PhrasesRoute,
});

const TOPIC_ICONS: Record<string, LucideIcon> = {
  greetings: Hand,
  politeness: Heart,
  "getting-by": LifeBuoy,
  "shopping-restaurant": Coffee,
  directions: MapPin,
  "small-talk": Smile,
  opinions: ThumbsUp,
  "time-plans": Clock,
  idioms: Lightbulb,
  fillers: MessagesSquare,
};

function PhrasesRoute() {
  const { theme } = Route.useSearch();
  const navigate = Route.useNavigate();
  if (theme) return <PhrasesPage key={theme} theme={theme} />;
  return (
    <div>
      <h1 className="text-4xl text-ink">{t("Phrases")}</h1>
      <ul className="mt-5 grid grid-cols-2 gap-3">
        {themes.map((item) => {
          const Icon = TOPIC_ICONS[item.id] ?? MessagesSquare;
          return (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => void navigate({ search: { theme: item.id } })}
              className="relative flex h-full min-h-28 w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#2a62ee] to-[#6b3fd4] p-3 text-center font-semibold text-white shadow-md active:scale-[0.98]"
            >
              <Icon className="absolute -right-2 -bottom-2 size-20 opacity-25" strokeWidth={1.5} aria-hidden="true" />
              <span className="relative">{item.title}</span>
            </button>
          </li>
          );
        })}
      </ul>
    </div>
  );
}

function PhrasesPage({ theme }: { theme: string }) {
  const navigate = Route.useNavigate();
  const hydrated = useHydrated();
  const knownPhrases = useLearner((state) => state.knownPhrases);
  const togglePhrase = useProgress((state) => state.togglePhrase);
  const cards = useLearner((state) => state.leitnerCards);
  const addCard = useProgress((state) => state.addLeitnerCard);
  const filtered = useMemo(() => expressionsInTheme(theme), [theme]);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [round, setRound] = useState<Question[] | null>(null);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);

  const question = round?.[index];
  const finished = round !== null && index >= round.length;

  return (
    <div>
      <button type="button" onClick={() => void navigate({ search: {} })} className="text-sm font-semibold text-accent">
        ← {t("Topics")}
      </button>
      <h1 className="mt-2 text-3xl text-ink">{themes.find((item) => item.id === theme)?.title}</h1>
      <Button
        variant="secondary"
        className="mt-4"
        onClick={() => {
          setRound(buildPhraseQuestions(filtered, 8));
          setIndex(0);
          setPicked(null);
          setCorrectCount(0);
        }}
        disabled={filtered.length < 4}
      >
        {t("Quiz these")}
      </Button>

      {round && !finished && question ? (
        <div className="mt-4 rounded-xl border border-line bg-card p-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm tabular-nums text-muted">
              {index + 1} / {round.length}
            </p>
            <button type="button" className="text-sm font-medium text-muted" onClick={() => setRound(null)}>
              {t("Close quiz")}
            </button>
          </div>
          <h2 className="mt-3 font-display text-3xl">{question.prompt}</h2>
          <div className="mt-4">
            <ChoiceList
              choices={question.choices}
              picked={picked}
              answer={question.answer}
              onPick={(choice) => {
                if (picked !== null) return;
                setPicked(choice);
                if (choice === question.answer) setCorrectCount((count) => count + 1);
              }}
            />
          </div>
          {picked !== null ? (
            <div className="mt-4">
              <p className="text-sm text-muted">{question.pron}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <ListenButton text={question.choices[question.answer] ?? ""} />
                <Button
                  variant="secondary"
                  onClick={() => {
                    setIndex(index + 1);
                    setPicked(null);
                  }}
                >
                  {index + 1 >= round.length ? t("Score") : t("Next")}
                </Button>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}

      {finished && round ? (
        <div className="mt-4 rounded-xl border border-line bg-accent-soft p-5">
          <h2 className="text-2xl">
            {t("{right} of {total}", { right: correctCount, total: round.length })}
          </h2>
          <Button className="mt-3" variant="secondary" onClick={() => setRound(null)}>
            {t("Back to the list")}
          </Button>
        </div>
      ) : null}

      {round ? null : (
      <ul className="mt-6 grid gap-3">
        {filtered.map((item) => {
          const shown = open[item.id];
          const known = hydrated && knownPhrases[item.id];
          return (
            <li key={item.id} className="rounded-xl border border-line bg-card p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium capitalize text-muted">{item.register}</p>
                  <h2 className="mt-1 font-display text-2xl">{item.target}</h2>
                  <p className="mt-1 text-sm text-muted">{item.pron}</p>
                </div>
                <ListenButton text={item.target.includes("…") ? item.example.target : item.target} label={t("Hear")} />
              </div>
              {shown ? (
                <div className="mt-3 text-sm">
                  <p>{item.base}</p>
                  {item.literal ? <p className="mt-1 text-muted">{t("Literally: {text}", { text: item.literal })}</p> : null}
                  <p className="mt-3 font-medium">{item.example.target}</p>
                  <p className="text-muted">{item.example.base}</p>
                  {item.note ? <p className="mt-2 text-muted">{item.note}</p> : null}
                </div>
              ) : (
                <p className="mt-3 text-sm text-muted">{item.cue || t("Tap to see the meaning.")}</p>
              )}
              <div className="mt-4 flex flex-wrap gap-2">
                <Button variant="secondary" onClick={() => setOpen((state) => ({ ...state, [item.id]: !shown }))}>
                  {shown ? t("Hide meaning") : t("Show meaning")}
                </Button>
                {cards.some((c) => c.target === item.target) ? (
                  <Button variant="success" disabled>{t("In Leitner")} ✓</Button>
                ) : (
                  <Button
                    disabled={!hydrated}
                    onClick={() => {
                      addCard({ target: item.target, base: item.base, example: item.example.target });
                      if (!known) togglePhrase(item.id);
                    }}
                  >
                    + {t("Leitner")}
                  </Button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      )}
    </div>
  );
}

