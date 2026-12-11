const value: unknown = import.meta.env.VITE_API_URL;


if  (typeof value !== "string" || value.length ===0) {
    throw new Error("VITE_API_URL is missing");
}

export const API_URL: string = value;

