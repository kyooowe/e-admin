import type { IUser, IUserCreate } from "../../interface/user.interface";
import { db } from "../db";
import { usersTable } from "../db/schema";
import { eq, and } from 'drizzle-orm';

export const usersService = {
	async createUser(data: IUserCreate) {
		try {
			const [user] = await db
				.insert(usersTable)
				.values(data)
				.returning();

			return {
				success: true,
				data: user,
			};
		} catch (error) {
			console.error("createUser error:", error);

			return {
				success: false,
				message: "Failed to create user",
				data: {}
			};
		}
	},

	async getUserByEmailAndPassword(data: IUser) {
		
		try {
			const [user] = await db
				.select()
				.from(usersTable)
				.where(
					and(
						eq(usersTable.email, data.email), eq(usersTable.password, data.password)
					)
				)
				.limit(1);

			if (!user) {
				return {
					success: false,
					message: "User not found",
				};
			}

			return {
				success: true,
				data: user
			};
		} catch (error) {
			console.error("getUserById error:", error);

			return {
				success: false,
				message: "Failed to fetch user",
				data: {}
			};
		}
	},

	async getUserById(id: number) {
		try {
			const [user] = await db
				.select()
				.from(usersTable)
				.where(eq(usersTable.id, id))
				.limit(1);

			if (!user) {
				return {
					success: false,
					message: "User not found",
				};
			}

			return {
				success: true,
				data: user
			};
		} catch (error) {
			console.error("getUserById error:", error);

			return {
				success: false,
				message: "Failed to fetch user",
				data: {}
			};
		}
	}

}
