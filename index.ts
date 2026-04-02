import { Elysia } from "elysia"
import { db } from "./src/db"
import { users } from "./src/db/schema"

const app = new Elysia()
  .get("/", () => "Vibe Coding - Elysia + Drizzle + MySQL is running!")
  .get("/users", async () => {
    return await db.select().from(users)
  })
  .post("/users", async ({ body }) => {
    // Basic implementation for demonstration
    const { name, email } = body as { name: string; email: string }
    return await db.insert(users).values({ name, email })
  })
  .listen(process.env.PORT ?? 3000)

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
)