import { prisma } from "../../lib/prisma";
import { formatBorn, formatDate, formatStatus } from "../../lib/format";


export default async function PersonnesPage() {

    const personnes = await prisma.person.findMany();

    return (
        <main>
            <h1>Liste de la famille Moussavou</h1>

            <ul>
                {personnes.map((personne) => (
                    <li key={personne.id}>
                        {personne.firstName} {personne.lastName} - {formatBorn(personne.gender)} en {formatDate(personne.birthDate, personne.birthDatePrecision)} - {formatStatus(personne.gender, personne.isDeceased)} {personne.isDeceased && ` : ${formatDate(personne.deathDate, personne.deathDatePrecision)}`}
                    </li>
                ))}
            </ul>
        </main>

        
    )
}