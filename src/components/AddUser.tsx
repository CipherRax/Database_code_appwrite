import {useEffect, useState} from "react";
import {createUser, listUsers, type UserDoc} from "../appwrite/database.ts";

const AddUser = () => {
    const [allUsers, setAllUsers] = useState<UserDoc[]>([])
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [phoneNumber, setPhoneNumber] = useState("")

    const fetchUsers = async () => {
        const res = await listUsers()
        setAllUsers(res.documents)
    }

    useEffect(() => {
        fetchUsers()
    }, [])
    const handleAddUser = async () => {
        if (!username || !email || !phoneNumber) return
        await createUser({username, email, phoneNumber})
        setUsername("")
        setEmail("")
        setPhoneNumber("") //to refresh the list
    }
    return (
        <div>
            <div>
                <h1>Users List</h1>

                <div>
                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <input
                        type="phoneNumber"
                        placeholder="phone number"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                    />
                    <button onClick={handleAddUser}>Add User</button>
                </div>

                {allUsers.map((user) => (
                    <div key={user.$id}>
                        <h2>{user.username}</h2>
                        <p>{user.email}</p>
                    </div>
                ))}
            </div>


        </div>
    );
};

export default AddUser;