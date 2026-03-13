import React,{useState,useEffect} from "react";
import axios from "axios";

function FakePostList(){

const [posts,setPosts]=useState([]);

useEffect(()=>{

axios.get("https://dummyjson.com/posts")
.then(res=>setPosts(res.data.posts));

},[]);

return(

<div>

<h2>Fake API Posts</h2>

<ul>

{posts.slice(0,10).map(p=>(
<li key={p.id}>{p.title}</li>
))}

</ul>

</div>

);

}

export default FakePostList;
