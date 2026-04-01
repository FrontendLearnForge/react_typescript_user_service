import React, { FC, useEffect, useState} from "react";
import { IUser } from "../types/types";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const UserItemsPage: FC = () => {

    const [user, setUser] = useState<IUser>();
    const params = useParams<{ id: string }>();

    const navigate=useNavigate()

    useEffect(() => {
        fetchUsers();
      }, [])

    async function fetchUsers() {
        try {
            const response = await axios.get<IUser>('https://jsonplaceholder.typicode.com/users/'+params.id)
            setUser(response.data)
        }
        catch (e) {
            alert(e)
        }
    }

    return (
        <div>
            <button onClick={()=> navigate("/users")}>
                Back
            </button>
            <h1>Страница пользователя {user?.name}</h1>
            <div>
                {user?.email}
            </div>
            <div>
                {user?.address.city} {user?.address.street} {user?.address.zipcode}
            </div>
        </div>
    );
};

export default UserItemsPage;