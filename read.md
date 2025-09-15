connect the database 
# 1. Run Postgres container
docker run --name job-report-db -e POSTGRES_USER=admin -e POSTGRES_PASSWORD=secret123 -e POSTGRES_DB=job_reports -p 5433:5432 -d postgres:15

# 2. Install Prisma
npm install @prisma/client
npm install -D prisma

# 3. Init Prisma
npx prisma init

# 4. Update .env with DB URL
# (postgresql://admin:secret123@localhost:5433/job_reports?schema=public)

# 5. Edit schema.prisma with your models

# 6. Run migration
npx prisma migrate dev --name init

# 7. Generate client
npx prisma generate

# 8. Optional: Open Prisma Studio
npx prisma studio

npm i @nestjs/config @nestjs/jwt @nestjs/passport passport passport-jwt argon2 class-validator class-transformer
npm i -D prisma
npm i @prisma/client
npm i config