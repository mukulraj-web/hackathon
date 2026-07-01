function Nav()
{
    return(
        <>
        <div className="nav" style={{background:"#3874FF", display:"flex", justifyContent:"space-around" }}  > 
            <img src="favicon.svg" height={50} paddingTop={10} alt="" />
            <h1  className=""> Reduce Food Waste</h1>
            <h2 style={{color:"white"}}>Home</h2>
            <h2 style={{color:"white" }}>About</h2>


        
        </div>
        </>
    )
}

export default Nav;