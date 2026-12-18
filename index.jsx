const index=()=>{
    const arr=["misu","misty","stristy","vishu"]
    const ans=arr.map((mis)=>{
        return(
            <>
            <h1>wlc to my clg:{mis}</h1></>
        )
    })
    return(<>
    
    <h1>this is my heding</h1>
    {ans}
    </>)
}
export default index;