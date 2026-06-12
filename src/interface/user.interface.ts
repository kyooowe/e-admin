import type { usersTable } from "@/schema";
import type { InferSelectModel } from "drizzle-orm";

export type IUser = InferSelectModel<typeof usersTable>;
export type IUserCreate = InferSelectModel<typeof usersTable>;