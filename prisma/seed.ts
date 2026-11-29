import "dotenv/config";
import { prisma } from "../lib/prisma";


async function main() {

  // 1. Tout d'abord, on supprime toutes les données existantes pour repartir d'une base vide
  await prisma.alliance.deleteMany();
  await prisma.person.deleteMany();
  await prisma.family.deleteMany();




  // 2. créer la famille 

  const famille = await prisma.family.create({
    data: {
      name: "Moussavou",
    },
  });


  // 2. créer Jean dans cette famille

    const jean = await prisma.person.create({
        data: {
            familyId: famille.id,
            firstName: "Jean",
            lastName: "Moussavou",
            gender: "male",
            personalToken: crypto.randomUUID(),

            birthDate: new Date("1940-01-01"),
            birthDatePrecision: "approximate",

            isDeceased: true,
            deathDate: new Date("2011-01-01"),
            deathDatePrecision: "year",
        },
    });

    // 3. créer Marthe dans cette famille

    const marthe = await prisma.person.create({
        data: {
            familyId: famille.id,
            firstName: "Marthe",
            lastName: "Ikapi",
            gender: "female",
            personalToken: crypto.randomUUID(),

            birthDate: new Date("1945-01-01"),
            birthDatePrecision: "year",

            isDeceased: false,

        },
    });

    const clarisse = await prisma.person.create({
      data : {
        familyId: famille.id,
        firstName: "Clarisse",
        lastName: "Nzé",
        gender: "female",
        personalToken: crypto.randomUUID(),


        birthDate: new Date("1972-01-01"),
        birthDatePrecision: "approximate",

        isDeceased: false,
      },
    });

    const awa = await prisma.person.create({
      data : {
        familyId: famille.id,
        firstName: "Awa",
        lastName: "Ndong",
        gender: "female",
        personalToken: crypto.randomUUID(),

        birthDate: new Date("1996-01-01"),
        birthDatePrecision: "year",

        isDeceased: false,
      },
    });

    const grace = await prisma.person.create({
      data : {
        familyId: famille.id,
        firstName: "Grace",
        lastName: "Mba",
        gender: "female",
        personalToken: crypto.randomUUID(),


        birthDate: new Date("1994-01-01"),
        birthDatePrecision: "year",

        isDeceased: false,
      },
    });

    const paul = await prisma.person.create({
      data: {
        familyId: famille.id,
        firstName: "Paul",
        lastName: "Moussavou",
        gender: "male",
        personalToken: crypto.randomUUID(),

        birthDate: new Date("1968-01-01"),
        birthDatePrecision: "year",

        isDeceased: false,
        fatherId: jean.id,
        motherId: marthe.id,
      },
    });

    const rose = await prisma.person.create({
      data: {
        familyId: famille.id,
        firstName: "Rose",
        lastName: "Moussavou",
        gender: "female",
        personalToken: crypto.randomUUID(),

        birthDate: new Date("1971-01-01"),
        birthDatePrecision: "year",

        isDeceased: false,
        fatherId: jean.id,
        motherId: marthe.id,
      },
    });

    const joel = await prisma.person.create({
      data: {
        familyId: famille.id,
        firstName: "Joël",
        lastName: "Moussavou",
        gender: "male",
        personalToken: crypto.randomUUID(),

        birthDate: new Date("1995-04-14"),
        birthDatePrecision: "exact",

        isDeceased: false,
        fatherId: paul.id,
        motherId: clarisse.id,
      },
    });

    const marie = await prisma.person.create({
      data: {
        familyId: famille.id,
        firstName: "Marie",
        lastName: "Moussavou",
        gender: "female",
        personalToken: crypto.randomUUID(),

        birthDate: new Date("1999-01-01"),
        birthDatePrecision: "year",

        isDeceased: false,
        fatherId: paul.id,
        motherId: clarisse.id,
      },
    });

    const kevin = await prisma.person.create({
      data: {
        familyId: famille.id,
        firstName: "Kevin",
        lastName: "Mba",
        gender: "male",
        personalToken: crypto.randomUUID(),

        birthDate: new Date("2016-01-01"),
        birthDatePrecision: "year",

        isDeceased: false,
        fatherId: joel.id,
        motherId: grace.id,
      },
    });

    const elie = await prisma.person.create({
      data: {
        familyId: famille.id,
        firstName: "Elie",
        lastName: "Moussavou",
        gender: "male",
        personalToken: crypto.randomUUID(),

        birthDate: new Date("2019-09-03"),
        birthDatePrecision: "exact",

        isDeceased: true,
        deathDate: new Date("2019-01-01"),
        deathDatePrecision: "year",

        fatherId: joel.id,
        motherId: awa.id,
      },
    });

    const nathan = await prisma.person.create({
      data: {
        familyId: famille.id,
        firstName: "Nathan",
        lastName: "Moussavou",
        gender: "male",
        personalToken: crypto.randomUUID(),

        birthDate: new Date("2022-01-01"),
        birthDatePrecision: "year",

        isDeceased: false,
        fatherId: joel.id,
        motherId: awa.id,
      },
    });

}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());