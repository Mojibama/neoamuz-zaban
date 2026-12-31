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
              "flex min-h-[4.25rem] items-center rounded-2xl border-2 border-b-4 px-5 py-4 text-start text-[1.05rem] font-semibold leading-snug transition-[background-color,border-color,transform,opacity] duration-[var(--motion-quick)] ease-[var(--ease-out)] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-default",
              !revealed && "border-[#e8e4da] border-b-[#ded9ce] bg-white text-ink hover:border-accent/40 hover:bg-[#fffdf8]",
              revealed && isAnswer && "pop border-ok bg-ok-soft text-ink",
              revealed && isPick && !isAnswer && "shake border-danger bg-danger-soft text-ink",
              revealed && !isAnswer && !isPick && "border-[#eeeae2] bg-[#fbfaf7] text-muted opacity-65",
            )}
          >
            {choice}
          </button>
        );
      })}
    </div>
  );
}
