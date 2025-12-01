import { useEffect, useState } from "react";
import { listUsers, updateUser, type UserDoc } from "../appwrite/database";

const UpdateUser = () => {
    const [allUsers, setAllUsers] = useState<UserDoc[]>([]);
    const [editId, setEditId] = useState<string | null>(null);
    const [editUsername, setEditUsername] = useState("");
    const [editPhoneNumber, setEditPhoneNumber] = useState("")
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
        await updateUser(editId, { username: editUsername, email: editEmail });
        setEditId(null);
        setEditUsername("");
        setEditEmail("");
        setEditPhoneNumber("");
        fetchUsers();
    };

    return (
        <div>
            <h1>Users List</h1>



            {/* Edit User */}
            {editId && (
                <div style={{ marginTop: "1rem" }}>
                    <input
                        type="text"
                        value={editUsername}
                        onChange={(e) => setEditUsername(e.target.value)}
                    />
                    <input
                        type="email"
                        value={editEmail}
                        onChange={(e) => setEditEmail(e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="phone number"
                        value={editPhoneNumber}
                        onChange={(e) => setEditPhoneNumber(e.target.value)}
                    />
                    <button onClick={handleUpdateUser}>Update User</button>
                </div>
            )}

            {/* Users List */}
            {allUsers.map((user) => (
                <div key={user.$id} style={{ marginTop: "1rem" }}>
                    <h2>{user.username}</h2>
                    <p>{user.email}</p>
                    <button onClick={() => handleEditClick(user)}>Edit</button>
                </div>
            ))}
        </div>
    );
};

export default UpdateUser;
