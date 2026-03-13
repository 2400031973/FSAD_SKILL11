import React,{useState,useEffect} from "react";

function UserList(){

const [users,setUsers]=useState([]);

useEffect(()=>{

fetch("https://jsonplaceholder.typicode.com/users")
.then(res=>res.json())
.then(data=>setUsers(data));

},[]);

return(

<div>

<h2>Users API</h2>

<ul>

{users.map(u=>(
<li key={u.id}>
{u.name} | {u.email} | {u.phone}
</li>
))}

</ul>

</div>

);

}

export default UserList;
