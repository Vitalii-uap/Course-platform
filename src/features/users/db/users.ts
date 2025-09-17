import { db } from "@/drizzle/db";
import { UserTable } from "@/drizzle/schema";
import { eq } from "drizzle-orm";

export async function insertUser(data: typeof UserTable.$inferInsert) {
  const [newUser] = await db
    .insert(UserTable)
    .values(data)
    .returning()
    .onConflictDoUpdate({
      target: [UserTable.clerkUserId],
      set: data,
    });

  if (newUser == null) throw new Error("Failed to create user");

  return newUser;
}

export async function updateUser(
  { clerkUserId }: { clerkUserId: string },
  data: Partial<typeof UserTable.$inferInsert>
) {
  const [UpdatedUser] = await db
    .update(UserTable)
    .set(data)
    .where(eq(UserTable.clerkUserId, clerkUserId))
    .returning();

  if (UpdatedUser == null) throw new Error("Failed to update user");

  return UpdatedUser;
}

export async function deleteUser({ clerkUserId }: { clerkUserId: string }) {
  const [UpdatedUser] = await db
    .update(UserTable)
    .set({
      deletedAt: new Date(),
      email: "redacted@deleted.com",
      name "Deleted User",
    })
    .where(eq(UserTable.clerkUserId, clerkUserId))
    .returning();

  if (UpdatedUser == null) throw new Error("Failed to update user");

  return UpdatedUser;
}
