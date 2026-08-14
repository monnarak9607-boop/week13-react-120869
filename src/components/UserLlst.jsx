import { useEffect, useState } from "react";

function USerList() {
    const {users, setUsers} = useState();

    useEffect(() => {
        fetch("https://jsonplaceholser.typicode.com/users")
        .then((res) => res.json())
        .then(setUsers);
    },[]);

    return (
        <div style={{ display: "flex",flaexDirection: "column",aligntems: "center",marginTop: 20}}>
            <ul style={{ maxWidth:400,padding:0,listStyle:"none",fontFamily:"sans-serif"}}>
                {users.map((u) => (
                    <li key={u.id} style={{padding: "10px",margin: "6px 0",background: "#f3f4f6",borderRadius: 8}}>
                        <strong>{u.name}</strong> <span style={{ color: "#666",fontSize: "0.9em"}}>({u.email})</span>
                    </li>
                ))}
            </ul>
        </div>
    );
    }
}