import { prisma } from "../../lib/prisma";
import { formatBorn, formatStatus, formatDeath } from "../../lib/format";

export default async function AdminPage() {

    const personnes = await prisma.person.findMany({
        where: {status : "pending"}
    });


    return (
        <main>
            <h1>Liste des personnes en attente de validation</h1>
            <ul>
                {personnes.map((personne) => (
                    <li key={personne.id}>
                        {personne.firstName} {personne.lastName} - {formatBorn(personne.gender, personne.birthDate, personne.birthDatePrecision)} - {personne.isDeceased ? formatDeath(personne.gender, personne.deathDate, personne.deathDatePrecision) : formatStatus(personne.gender, personne.isDeceased)}
                    </li>
                ))}
            </ul>
        </main>
    )
}