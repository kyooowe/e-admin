const API_URL = "http://localhost:3001/api/";

export const useApi = {
	get: async <T>(path: string): Promise<T> => {
		const res = await fetch(`${API_URL}${path}`);
		return await res.json();
	},

	post: async <T>(path: string, body: unknown): Promise<T> => {
		const res = await fetch(`${API_URL}${path}`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(body),
		});

		return await res.json();
	},
};