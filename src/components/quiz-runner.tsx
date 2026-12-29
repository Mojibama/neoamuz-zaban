import { t } from "@/lib/i18n";
import { useState } from "react";
import { ChoiceList } from "@/components/choices";
import { Button } from "@/components/ui/button";
import { PASS, type ExamQuestion } from "@/data/course";
import { useProgress } from "@/lib/progress";

export function QuizRunner({ questions, onDone }: { questions: ExamQuestion[]; onDone?: (percent: number) => void }) {
  // Keep the question list fixed for the whole round.
  const [list, setList] = useState(questions);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [right, setRight] = useState(0);
  const mark = useProgress((s) => s.markQuestion);
  const item = list[index];
  const percent = Math.round((right / Math.max(1, list.length)) * 100);

  if (!item) {
    return (
      <div className="mt-4 rounded-xl border border-line bg-accent-soft p-5 text-center">
        <p className="font-display text-4xl">{percent}%</p>
        <p className="mt-2">
          {t("{right} of {total}", { right, total: list.length })} · {percent >= PASS ? t("Passed") : t("{n}% needed to pass", { n: PASS })}
        </p>
        <Button
          className="mt-4"
          onClick={() => {
            setList(questions);
            setIndex(0);
            setRight(0);
            setPicked(null);
          }}
        >
          {t("Try again")}
        </Button>
      </div>
    );
  }

  return (
    <div className="mt-4 rounded-xl border border-line bg-card p-5">
      <p className="text-sm text-muted">
        {index + 1} / {list.length}
      </p>
      <p className="mt-2 text-lg font-medium">{item.q}</p>
      <div className="mt-4">
        <ChoiceList
          key={item.key}
          choices={item.choices}
          picked={picked}
          answer={item.answer}
          onPick={(choice) => {
            if (picked !== null) return;
            setPicked(choice);
            mark(item.key, choice === item.answer);
            if (choice === item.answer) setRight((n) => n + 1);
          }}
        />
      </div>
      {picked !== null ? (
        <Button
          className="mt-4 w-full"
          onClick={() => {
            if (index + 1 >= list.length) onDone?.(percent);
            setIndex(index + 1);
            setPicked(null);
          }}
        >
          {index + 1 >= list.length ? t("Score") : t("Next")}
        </Button>
      ) : null}
    </div>
  );
}
