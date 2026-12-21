import { useState } from "react";
const app=()=>{
    const [name,setName]=useState("");
     const [city,setCity]=useState("");
     const handleSet=()=>{
        console.log({name:name,city:city});
     }
    return(<>
       Enter  name: <input type="text" value={name} onChange={(e)=>{setName(e.target.value)}}/>
   <br/>
    Enter city: <input type="text" value={city} onChange={(e)=>{setCity(e.target.value)}}/>
    <br/>
    <button onClick={handleSet}> save</button>
    </>)

}
export default app;