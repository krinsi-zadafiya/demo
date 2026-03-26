import React, { useEffect, useState } from "react";
import { Button } from 'primereact/button';
// import { InputText } from 'primereact/inputtext';
import axios from "axios";


function Home() {
    const [users, setUsers] = useState([]);
    const [editId, setEditId] = useState(null);
    const [editData, setEditData] = useState({
        name: "",
        foodtype: "",
        price: ""
    });


    const handleEditClick = (user) => {
        setEditData({
            name: user.name,
            foodtype: user.foodtype,
            price: user.price
        });
        setEditId(user.id);
    };

    // const addfood = async () => {
    //     try {
    //         const res = await axios.post('http://localhost:3001/addfood', editData);

    //         setUsers({ ...users, [res.data.id]: res.data });
    //         alert('Add successfully');
    //     } catch (err) {
    //         console.error(err);
    //         alert('Failed to add food');
    //     }
    // }


    const updateitem = async (id) => {
        try {
            const res = await axios.put(
                `http://localhost:3001/updatefood/${id}`,
                editData
            );

            setUsers(prevUsers =>
                prevUsers.map(user =>
                    user.id === id ? { ...user, ...editData } : user
                )
            );

            alert("Updated successfully");
        } catch (err) {
            console.error(err);
        }
    };



    const deleteitem = async (id) => {
        const res = await axios.delete(`http://localhost:3001/deletefood/${id}`);
        setUsers(users.filter(user => user.id !== id));
        alert(res.data.message);

    }


    useEffect(() => {
        fetch("http://localhost:3001/food")
            .then(res => res.json())
            .then(data => {
                setUsers(data);
            })
            .catch(err => console.error(err));
    }, []);


    return (
        <div>
            <div className="header">
                <h1>Home Page </h1>
            </div>
            <h1>Food List</h1>

            <table border="1" cellPadding="10" >
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Categories</th>
                        <th>Price</th>
                        <th colSpan="2">Opeartion</th>

                    </tr>
                </thead>

                <tbody>
                    {Array.isArray(users) &&
                        users.map(user => (
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.name}</td>
                                <td>{user.foodtype}</td>
                                <td>{user.price}</td>
                                <td>{<Button onClick={() => handleEditClick(user)}>Update</Button>}</td>
                                <td>{<Button onClick={() => deleteitem(user.id)} >Delete</Button>}</td>
                            </tr>
                        ))}
                </tbody>
            </table>
            <input
                type="text"
                placeholder="Name"
                value={editData.name}
                onChange={(e) =>
                    setEditData({ ...editData, name: e.target.value })
                }
            />

            <input
                type="text"
                placeholder="Category"
                value={editData.foodtype}
                onChange={(e) =>
                    setEditData({ ...editData, foodtype: e.target.value })
                }
            />

            <input
                type="number"
                placeholder="Price"
                value={editData.price}
                onChange={(e) =>
                    setEditData({ ...editData, price: e.target.value })
                }
            />
            <td>
                <Button onClick={() => updateitem(editId)}>Save</Button>
            </td>
            <td>
                {/* <Button onDoubleClick={addfood()}>Create</Button> */}
            </td>
        </div>
    );
}

export default Home;