function Card({children}){

return(

<div
style={{
background:"rgba(255,255,255,.03)",
backdropFilter:"blur(30px)",
border:"none",
borderRadius:"32px",
padding:"32px",
marginBottom:"28px",
boxShadow:"0 30px 80px rgba(0,0,0,.28)",
transition:"all .25s ease"
}}
onMouseEnter={(e)=>{
e.currentTarget.style.transform="translateY(-4px)";
e.currentTarget.style.boxShadow="0 40px 100px rgba(0,0,0,.35)";
}}
onMouseLeave={(e)=>{
e.currentTarget.style.transform="translateY(0)";
e.currentTarget.style.boxShadow="0 30px 80px rgba(0,0,0,.28)";
}}
>

{children}

</div>

);

}

export default Card;