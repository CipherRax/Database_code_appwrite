import { databases } from "./config";
import type { Models } from "appwrite";

const DATABASE_ID = import.meta.env.VITE_DATABASEID as string;
const COLLECTION_ID = import.meta.env.VITE_COLLECTIONID as string;

export interface UserDoc extends Models.Document {
    username?: string;
    email?: string;
    phoneNumber?: string;
}

export const listUsers = async () => {
    return await databases.listDocuments<UserDoc>(DATABASE_ID, COLLECTION_ID, []);
};

export const createUser = async (data: { username: string; email: string; phoneNumber: string }) => {
    return await databases.createDocument<UserDoc>(
        DATABASE_ID,
        COLLECTION_ID,
        "unique()", // Appwrite generates a unique ID
        data
    );
};


export const updateUser = async (id: string, data: { username?: string; email?: string; phonNumber?: string }) => {
    return await databases.updateDocument<UserDoc>(
        DATABASE_ID,
        COLLECTION_ID,
        id,
        data
    );
};


export const deleteUser = async (id: string) => {
    return await databases.deleteDocument(
        DATABASE_ID,
        COLLECTION_ID,
        id
    );
};
