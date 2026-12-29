export function MasteryDots({ value }: { value: number }) {
  return (
    <span className="inline-flex items-center gap-1" aria-label={`${value} of 3 steady`}>
      {[0, 1, 2].map((index) => (
        <span
          key={index}
          className={index < value ? "size-1.5 rounded-full bg-accent" : "size-1.5 rounded-full bg-line"}
        />
      ))}
    </span>
  );
}
