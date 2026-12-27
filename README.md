# Assignment 5 — Sequelize v6

All 14 APIs, 3 models, associations, validations, hooks, soft delete, and the
Remove Element bonus are implemented. Each assignment question is included
as a comment above its solution. The folder structure follows the lecture:
controllers define routers, services implement logic, and models live in DB/Models.

## Run locally

Requirements: Node.js 22+ and MySQL.

1. Create a development database: `CREATE DATABASE IF NOT EXISTS assignment5;`
2. Run `npm ci`.
3. Edit `src/config/.dev.env` with your MySQL credentials. If the env file is
   missing after cloning, copy `.dev.env.example` to `.dev.env`.
4. Run `npm run start:dev`.

For production mode, use `.prod.env` and `npm run start:prod`. Create the
corresponding database first. Real credentials must not be committed to Git.

The server defaults to http://localhost:3000.

## Notes

- Express 5, Sequelize 6, mysql2, cross-env and dotenv.
- A2 deliberately skips Sequelize validations as required. Existing users
  retain their password if not supplied. New users require a password.
- Passwords are salted and hashed; owner checks use the given userId in the
  body as an assignment simulation, not real authentication.
- Both /user/:id and /users/:id work because the PDF uses mixed URL naming.
- The bonus solution is in bonus.js.
- Tests and the Postman collection are omitted as requested. The original PDF
  still lists a Postman collection among submission instructions.
