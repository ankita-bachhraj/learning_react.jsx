import { useEffect, useState } from "react";
const app=()=>{
    const [count,setCount] =useState(0);
    const [multi,setMulti] =useState(0);
    useEffect(()=>{
       setMulti(count*2)
    },[count])
    return(
        <>
        <h1>my count:{count}</h1>
         <h1>my mupltipilaction:{multi}</h1>
         <button onClick={()=>{setCount(count+1)}}> click here...!</button>
        
        </>
    )
}
export default app;











// import { useEffect, useState } from "react";
// const app=()=>{
//     const [count,setCount] =useState(0);
//     useEffect(()=>{
//         setTimeout(()=>{
//             setCount(count+1)
//         },5000);
//     },[])
//     return(
//         <>
//         <h1>my count:{count}</h1>
        
//         </>
//     )
// }
// export default app;








// import { useEffect, useState } from "react";
// const app=()=>{
//     const [count,setCount] =useState(0);
//     useEffect(()=>{
//         setTimeout(()=>{
//             setCount(count+1)
//         },5000);
//     })
//     return(
//         <>
//         <h1>my count:{count}</h1>
        
//         </>
//     )
// }
// export default app;












// const app=()=>{
//     const myName=(fnm)=>{
//         alert(`hi i am ${from} from bhpl`)
//     }
//     return(<>
//     <h1>wlc to clg</h1>
//     <button onClick={ ()=>{myName("nida")}}>click</button>
    
//     </>)
// }
// export default app;


// const app=()=>{

// const display=(nm,e)=>{
//     console.log{"hi i am "+"nm"+"from bhopal"+"Event:"+e.type};
// }

//     return(<>
    
//     <h1>wlc to miracle</h1>
//     <button onClick={(e)=>{display("Nida",e)}}>click</button>
    
    
//     </>)
// }
// export default app;

// const app=()=>{
//     const display=(e)=>{
//         alert(`hello-${e.type}`)
//     }
//     return(<>
//     <h1>wlc to my clg</h1>
//     <button onClick={display}> click</button>
//     </>)
// }
// export default app;



// const app=()=>{
//     const display=(e)=>{
//      const nm=e.target.name;
//       const val=e.target.value;
//       console.log("Name:"+nm+"Value:"+val);
//     }
//     return(<>
//     <h1>wlc to my clg</h1>
//     <button name="mybtn1" value="btnval1" onClick={display}> click</button>
//     </>)
// }
// export default app;

// const app=()=>{
//     const display=(e)=>{
//      const nm=e.target.name;
//       const val=e.target.value;
//       console.log("Name:"+nm+"Value:"+val);
//     }
//     return(<>
//     <h1>wlc to my clg</h1>
//     <input type="text" name="city"onChange={display}/>
//     </>)
// }
// export default app;


// import { useState } from "react";
// const app=()=>{
//     const [color,setColor]=useState("red")
//     return(<>
//     <h1>my favourrite color:{color}</h1>
//     <button onClick={()=>{setColor("Green")}}>Green</button></>)
// }
// export default app;

//  import { useState } from "react";
//  const app=()=>{
//     const[count,setColor]=useState(0);
//     return(<>
//     <h1><u>count app</u></h1>
//     <button onClick={()=>{setColor(count+1)}}>increemnent</button>
//     <h1>{count}</h1>
//         <button onClick={()=>{setColor(count-1)}}>increemnent</button></>)
//  }
//  export default app;


//  import { useState } from "react";
//  const app=()=>{
//     const[count,setColor]=useState(0);
//     const display=()=>{
//         if(count<=0){
//             alert("you cant incree");
//         }
//         else{
//             setColor(count-1)
//         }

//     }
//     return(<>
//     <h1><u>count app</u></h1>
//     <button onClick={()=>{setColor(count+1)}}>increemnent</button>
//     <h1>{count}</h1>
//         <button onClick={display}>decreemnent</button></>)
//  }
//  export default app;








// import  './index.jsx'
// const App=()=>{
// const Student=[
//   {
//     "rollno":11,
//     "name":"anku",
//     "city":"bhopal"
//   },
//     {
//     "rollno":12,
//     "name":"manku",
//     "city":"indore"
//   },
//     {
//     "rollno":13,
//     "name":"annu",
//     "city":"sanju"
//   },
//     {
//     "rollno":14,
//     "name":"anu",
//     "city":"bhopal"
//   },
//     {
//     "rollno":15,
//     "name":"ansu",
//     "city":"bhopal"
//   },
//     {
//     "rollno":16,
//     "name":"anisu",
//     "city":"bhopal"
//   },
//     {
//     "rollno":17,
//     "name":"anju",
//     "city":"bhopal"
//   },
//     {
//     "rollno":18,
//     "name":"anku",
//     "city":"bhopal"
//   }

// ]
// const ans=Student.map((index)=>{
//   return(
//     <>
//     <tr>
//       <td>
//       {index.rollno}</td>
//        <td>
//       {index.name}</td>
//        <td>
//       {index.city}</td>
//       </tr></>
//   )
// }

// )
// return(
//   <>
//   <h1>welcome to my clg</h1>
//   <table align="center"bgcolor="yellow"width="800"border="2"height="600" >
//     <tr><th>rollno</th>
//          <th>name</th>
//           <th>city</th>
//       </tr>
//           {ans}
//           </table></>
// )
// }
// export default App;





// const App=()=>{
//   const name=["raju","sanju","manju","kanju"];
//   const ans=name.map((index)=>{
//     return(<>
    
//     <h1>welcome to my class:{index}</h1>
    
    
    
//     </>)
//   })
//   return(<>
  
//   <h1>welcome to my App</h1>
//   {ans}
  
  
//   </>
  
//  )
// }
// export default App;
