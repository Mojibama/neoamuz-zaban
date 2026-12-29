import { cn } from "@/lib/cn";

export function ChoiceList({
  choices,
  picked,
  answer,
  onPick,
}: {
  choices: string[];
  picked: number | null;
  answer: number;
  onPick: (index: number) => void;
}) {
  return (
    <div className="grid gap-2">
      {choices.map((choice, index) => {
        const revealed = picked !== null;
        const isAnswer = index === answer;
        const isPick = index === picked;
        return (
          <button
            key={choice}
            type="button"
            dir="auto"
            disabled={revealed}
            onClick={() => onPick(index)}
            className={cn(
              "min-h-12 rounded-lg border px-4 py-3 text-start text-base transition-[background-color,border-color,transform] duration-[var(--motion-quick)] ease-[var(--ease-out)] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-default",
              !revealed && "border-line bg-card hover:bg-paper-deep",
              revealed && isAnswer && "pop border-ok bg-ok-soft text-ok",
              revealed && isPick && !isAnswer && "shake border-danger bg-danger-soft text-danger",
              revealed && !isAnswer && !isPick && "border-line bg-card text-muted",
            )}
          >
            {choice}
          </button>
        );
      })}
    </div>
  );
}
