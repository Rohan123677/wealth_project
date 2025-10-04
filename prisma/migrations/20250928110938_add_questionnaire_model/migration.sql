-- CreateTable
CREATE TABLE "public"."questionnaires" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "responses" JSONB NOT NULL,
    "completedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "questionnaires_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "questionnaires_userId_key" ON "public"."questionnaires"("userId");

-- AddForeignKey
ALTER TABLE "public"."questionnaires" ADD CONSTRAINT "questionnaires_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."users"("clerkUserId") ON DELETE CASCADE ON UPDATE CASCADE;
