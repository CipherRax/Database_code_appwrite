import { useEffect, useState } from "react";
import { databases } from "../appwrite/config";
import type {Models} from "appwrite";

const DATABASE_ID = import.meta.env.VITE_DATABASEID as string;
const COLLECTION_ID = import.meta.env.VITE_COLLECTIONID as string;

interface UserDoc  extends Models.Document{
    $id: string;
    username?: string;
    email?: string;
    phoneNumber?: string;
}

const Users = () => {
    const [allUsers, setAllUsers] = useState<UserDoc[]>([]);

    useEffect(() => {
        init();
    }, []);

    const init = async () => {
        try {
            const res = await databases.listDocuments<UserDoc>(
                DATABASE_ID,
                COLLECTION_ID,
                [] // ← REQUIRED in Appwrite v13+
            );

            console.log("Fetched documents:", res.documents);
            setAllUsers(res.documents);
        } catch (err) {
            console.error("Error fetching documents", err);
        }
    };

    return (
        <div>
            <h1>Users List</h1>

            {allUsers.length === 0 && <p>No users found.</p>}

            {allUsers.map((user) => (
                <div key={user.$id}>
                    <h2>{user.username}</h2>
                    <h3>{user.email}</h3>
                    <h4>{user.phoneNumber}</h4>
                </div>
            ))}
        </div>
    );
};

export default Users;
