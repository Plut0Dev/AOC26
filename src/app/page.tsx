import Link from "next/link";
import { Suspense } from "react";
import { doors } from "@/doors";
import { isOpen, YEAR } from "@/lib";

async function Door({ day }: { day: number }) {
  return (await isOpen(day)) ? (
    <Link href={`/tag/${day}`} className="door open">{day}</Link>
  ) : (
    <span className="door closed">{day}</span>
  );
}

export default function Home() {
  return (
    <main>
      <h1>Adventskalender {YEAR}</h1>
      <div className="grid">
        {Array.from({ length: doors.length }, (_, i) => (
          <Suspense key={i} fallback={<span className="door closed">{i + 1}</span>}>
            <Door day={i + 1} />
          </Suspense>
        ))}
      </div>
    </main>
  );
}
