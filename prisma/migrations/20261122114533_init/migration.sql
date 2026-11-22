
CREATE TYPE "Gender" AS ENUM ('male', 'female');

-- CreateEnum
CREATE TYPE "DatePrecision" AS ENUM ('exact', 'month', 'year', 'approximate');

-- CreateEnum
CREATE TYPE "ValidationStatus" AS ENUM ('pending', 'validated', 'rejected');

-- CreateEnum
CREATE TYPE "AllianceType" AS ENUM ('marriage', 'customary_marriage', 'partnership');

-- CreateEnum
CREATE TYPE "EndReason" AS ENUM ('divorce', 'separation', 'death');

-- CreateTable
CREATE TABLE "people" (
    "id" SERIAL NOT NULL,
    "familyId" INTEGER NOT NULL,
    "firstName" TEXT NOT NULL,
    "lastName" TEXT NOT NULL,
    "gender" "Gender" NOT NULL,
    "fatherId" INTEGER,
    "motherId" INTEGER,
    "birthDate" DATE,
    "birthDatePrecision" "DatePrecision",
    "isDeceased" BOOLEAN NOT NULL DEFAULT false,
    "deathDate" DATE,
    "deathDatePrecision" "DatePrecision",
    "status" "ValidationStatus" NOT NULL DEFAULT 'pending',
    "personalToken" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "people_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "alliances" (
    "id" SERIAL NOT NULL,
    "person1Id" INTEGER NOT NULL,
    "person2Id" INTEGER NOT NULL,
    "type" "AllianceType" NOT NULL,
    "startDate" DATE,
    "startDatePrecision" "DatePrecision",
    "endDate" DATE,
    "endDatePrecision" "DatePrecision",
    "endReason" "EndReason",
    "status" "ValidationStatus" NOT NULL DEFAULT 'pending',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "alliances_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "families" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "families_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "people_personalToken_key" ON "people"("personalToken");

-- CreateIndex
CREATE INDEX "people_fatherId_idx" ON "people"("fatherId");

-- CreateIndex
CREATE INDEX "people_motherId_idx" ON "people"("motherId");

-- CreateIndex
CREATE INDEX "people_familyId_idx" ON "people"("familyId");

-- CreateIndex
CREATE INDEX "alliances_person1Id_idx" ON "alliances"("person1Id");

-- CreateIndex
CREATE INDEX "alliances_person2Id_idx" ON "alliances"("person2Id");

-- CreateIndex
CREATE UNIQUE INDEX "alliances_person1Id_person2Id_key" ON "alliances"("person1Id", "person2Id");

-- AddForeignKey
ALTER TABLE "people" ADD CONSTRAINT "people_familyId_fkey" FOREIGN KEY ("familyId") REFERENCES "families"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "people" ADD CONSTRAINT "people_fatherId_fkey" FOREIGN KEY ("fatherId") REFERENCES "people"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "people" ADD CONSTRAINT "people_motherId_fkey" FOREIGN KEY ("motherId") REFERENCES "people"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "alliances" ADD CONSTRAINT "alliances_person1Id_fkey" FOREIGN KEY ("person1Id") REFERENCES "people"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "alliances" ADD CONSTRAINT "alliances_person2Id_fkey" FOREIGN KEY ("person2Id") REFERENCES "people"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddCheck
ALTER TABLE "people"
  ADD CONSTRAINT "people_birth_date_precision_check"
  CHECK (("birthDate" IS NULL) = ("birthDatePrecision" IS NULL));

-- AddCheck
ALTER TABLE "people"
  ADD CONSTRAINT "people_death_date_precision_check"
  CHECK (("deathDate" IS NULL) = ("deathDatePrecision" IS NULL));

-- AddCheck
ALTER TABLE "alliances"
  ADD CONSTRAINT "alliances_start_date_precision_check"
  CHECK (("startDate" IS NULL) = ("startDatePrecision" IS NULL));

-- AddCheck
ALTER TABLE "alliances"
  ADD CONSTRAINT "alliances_end_date_precision_check"
  CHECK (("endDate" IS NULL) = ("endDatePrecision" IS NULL));


-- AddCheck
ALTER TABLE "people"
    ADD CONSTRAINT "people_death_date_check_is_deceased"
    CHECK ("deathDate" IS NULL OR "isDeceased" = true);

-- AddCheck
ALTER TABLE "alliances"
    ADD CONSTRAINT "alliances_end_date_check_end_reason"
    CHECK ("endDate" IS NULL OR "endReason" IS NOT NULL);


-- AddCheck
ALTER TABLE "people"
    ADD CONSTRAINT "people_not_own_parent_check"
    CHECK ("fatherId" <> "id" AND "motherId" <> "id");

-- AddCheck
ALTER TABLE "people"
    ADD CONSTRAINT "people_father_mother_check"
    CHECK ("fatherId" <> "motherId");



-- AddCheck
ALTER TABLE "alliances"
    ADD CONSTRAINT "alliances_person1Id_person2Id_check"
    CHECK ("person1Id" < "person2Id");


-- AddCheck
ALTER TABLE "alliances"
    ADD CONSTRAINT "alliances_end_date_check_start_date"
    CHECK ("endDate" IS NULL OR "startDate" IS NULL OR "endDate" >= "startDate");


-- AddCheck
ALTER TABLE "alliances"
    ADD CONSTRAINT "alliances_divorce_requires_marriage_check"
    CHECK ("endReason" <> 'divorce' OR "type" IN ('marriage', 'customary_marriage'));
