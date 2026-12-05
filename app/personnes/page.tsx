import { prisma } from "../../lib/prisma";
import { formatBorn,  formatStatus, formatDeath } from "../../lib/format";


export default async function PersonnesPage() {

    const personnes = await prisma.person.findMany();

    return (
        <main>
            <h1>Liste de la famille Moussavou</h1>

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