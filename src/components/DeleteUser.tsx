import { useEffect, useState } from "react";
import { listUsers, updateUser, deleteUser, type UserDoc } from "../appwrite/database";

const DeleteUser = () => {
    const [allUsers, setAllUsers] = useState<UserDoc[]>([]);

    const [editPhoneNumber, setEditPhoneNumber] = useState("")
    const [editId, setEditId] = useState<string | null>(null);
    const [editUsername, setEditUsername] = useState("");
    const [editEmail, setEditEmail] = useState("");

    const fetchUsers = async () => {
        const res = await listUsers();
        setAllUsers(res.documents);
    };

    useEffect(() => {
        fetchUsers();
    }, []);


    const handleEditClick = (user: UserDoc) => {
        setEditId(user.$id);
        setEditUsername(user.username || "");
        setEditEmail(user.email || "");
        setEditPhoneNumber(user.phoneNumber || "");
    };

    const handleUpdateUser = async () => {
        if (!editId) return;
        await updateUser(editId, { username: editUsername, email: editEmail, phonNumber: editPhoneNumber });
        setEditId(null);
        setEditUsername("");
        setEditEmail("");
        setEditPhoneNumber("");
        fetchUsers();
    };

    const handleDeleteUser = async (id: string) => {
        await deleteUser(id);
        fetchUsers(); // refresh list
    };

    return (
        <div>
            <h1>DeleteUser List</h1>

            {/* DeleteUser List */}
            {allUsers.map((user) => (
                <div key={user.$id} style={{ marginTop: "1rem" }}>
                    <h2>{user.username}</h2>
                    <p>{user.email}</p>
                    <button onClick={() => handleEditClick(user)}>Edit</button>
                    <button onClick={() => handleDeleteUser(user.$id)}>Delete</button>
                </div>
            ))}
        </div>
    );
};

export default DeleteUser;
