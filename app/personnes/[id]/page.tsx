import { notFound } from "next/navigation";
import { connection } from "next/server";
import { prisma } from "../../../lib/prisma";
import { formatDate, formatStatus, formatBorn, formatGeneration, formatAncestor  } from "../../../lib/format";
import Link from "next/link";

export default async function PersonnePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // "abc" ou "12x" ne sont pas des identifiants valides : page 404
  const personId = Number(id);
  if (!Number.isInteger(personId)) notFound();

  // la page lit la base : elle doit être rendue à chaque requête
  await connection();

  const personne = await prisma.person.findUnique({
    where: { id: personId },
  });

  if (!personne) notFound();

  const descendants = await prisma.$queryRaw<
    { id: number; firstName: string; lastName: string; level: number }[]
  >`
    WITH RECURSIVE descendants AS (
    SELECT id, "firstName", "lastName", 1 AS level FROM people
    WHERE "fatherId" = ${personId} OR  "motherId" = ${personId}

    UNION ALL

    SELECT p.id, p."firstName", p."lastName", d.level + 1

    FROM people p
    JOIN descendants d ON p."fatherId" = d.id OR p."motherId" = d.id
  )
  SELECT id, "firstName", "lastName", level FROM descendants
  ORDER BY level, "firstName"
  `;

 
  const ancetres = await prisma.$queryRaw<
    { id : number; firstName: string; lastName: string; level: number }[]
  >`
    WITH RECURSIVE ancetres AS (
    SELECT id, "firstName","lastName", "fatherId", "motherId", 0 AS level
    FROM people WHERE id = ${personId}

    UNION ALL

    SELECT p.id, p."firstName", p."lastName", p."fatherId", p."motherId", a.level + 1
    FROM people p
    JOIN ancetres a ON p.id = a."fatherId" OR p.id = a."motherId"
    WHERE a.level < 50
  )
  SELECT "id", "firstName", "lastName", level FROM ancetres WHERE id <> ${personId}
  ORDER BY level, "firstName"
  `;

  console.log(ancetres);

  

  return (
    <main>
      <h1>
        {personne.firstName} {personne.lastName}
      </h1>
      <p>{formatBorn(personne.gender)} en  {formatDate(personne.birthDate, personne.birthDatePrecision)}</p>
      <p>
        Statut : {formatStatus(personne.gender, personne.isDeceased)} {personne.isDeceased && ` : ${formatDate(personne.deathDate, personne.deathDatePrecision)}`}
      </p>
      {descendants.length > 0 && (
        <>
          <h2>Descendants ({descendants.length})</h2>
          <ul>
            {descendants.map((descendant) => (
              <li key={descendant.id}>
                <Link href={`/personnes/${descendant.id}`}>
                  {descendant.firstName} {descendant.lastName}
                </Link>{" "}
                ({formatGeneration(descendant.level)})
              </li>
            ))}
          </ul>
        </>
      )}

      {ancetres.length > 0 && (
        <>
          <h2>Ancêtres ({ancetres.length})</h2>
          <ul>
            {ancetres.map((ancetre) => (
              <li key={ancetre.id}>
                <Link href={`/personnes/${ancetre.id}`}>
                  {ancetre.firstName} {ancetre.lastName}
                </Link>{" "}
                ({formatAncestor(ancetre.level)})
              </li>
            ))}
          </ul>
        </>
      )}
    </main>  
  );
}
