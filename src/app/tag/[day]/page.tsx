import Link from "next/link";
import { notFound } from "next/navigation";
import { readFile } from "node:fs/promises";
import { Suspense } from "react";
import { doors } from "@/doors";
import { isOpen } from "@/lib";

async function Answer({ params }: { params: PageProps<"/tag/[day]">["params"] }) {
  const day = Number((await params).day);
  if (!Number.isInteger(day) || day < 1 || day > doors.length) notFound();
  if (!(await isOpen(day))) return <p>Noch zu! 🔒</p>;

  const file = `inputs/${String(day).padStart(2, "0")}.txt`;
  const input = await readFile(file, "utf8").catch(() => "");
  const { part1, part2 } = doors[day - 1];
  return (
    <>
      <h1>Türchen {day}</h1>
      <h2>Teil 1</h2>
      <pre className="answer">{String(part1(input))}</pre>
      <h2>Teil 2</h2>
      <pre className="answer">{String(part2(input))}</pre>
    </>
  );
}

export default function Page({ params }: PageProps<"/tag/[day]">) {
  return (
    <main>
      <Link href="/">← zurück</Link>
      <Suspense fallback={<p>Öffne…</p>}>
        <Answer params={params} />
      </Suspense>
    </main>
  );
}
