import { useState,useEffect } from "react";
import axios from "axios";
const app=()=>{

const [mydata,setdata]=useState([]);
const laodData=async ()=>{
    const response= await axios.get("https://jsonplaceholder.typicode.com/posts");
    setdata(response.data)
}
useEffect(()=>{
    laodData()
},[])
const ans = mydata.map((index)=> {
    return(
        <><tr>
            <td>{index.userId}</td>
             <td>{index.id}</td>
              <td>{index.title}</td>
               <td>{index.body}</td>
        </tr>
        </>
    )

})
return(<>
<h1>welcom to my app</h1>
<hr sixe="4"/>
<table align="center" width="800"bgcolor="blue" color="white">
    <tr bgcolor="orange"><th>User Id</th>
    <th> Id</th>
    <th>Title</th>
    <th>Body</th></tr>
    {ans}</table>
    </>)

}
export default app;
