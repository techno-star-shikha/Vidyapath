import {Link,useLocation} from "react-router-dom";

function Sidebar(){

const location=useLocation();

const itemStyle=(path)=>({

display:"block",

padding:"14px 18px",

marginBottom:"8px",

borderRadius:"16px",

textDecoration:"none",

color:

location.pathname===path

?"#fff"

:"#94a3b8",

background:

location.pathname===path

?"rgba(59,130,246,.18)"

:"transparent",

fontWeight:

location.pathname===path

?"700"

:"500",

transition:"all .2s ease"

});

return(

<aside

style={{

width:"250px",

height:"calc(100vh - 40px)",

position:"fixed",

top:"20px",

left:"20px",

zIndex:100,

padding:"30px 20px",

boxSizing:"border-box",

borderRadius:"32px",

background:

"rgba(15,23,42,.55)",

backdropFilter:

"blur(30px)",

boxShadow:

"0 25px 80px rgba(0,0,0,.45)"

}}

>

<div style={{marginBottom:"70px"}}>

<h1

style={{

margin:0,

fontSize:"42px",

fontWeight:"800",

letterSpacing:"-1px"

}}

>

Vidyapath

</h1>

<p
style={{
marginTop:"14px",
fontSize:"14px",
letterSpacing:"0.5px",
color:"#64748b"
}}
>

AI Academic Planner

</p>

</div>



<nav>

<Link

to="/"

style={itemStyle("/")}

>

Dashboard

</Link>



<Link

to="/subjects"

style={itemStyle("/subjects")}

>

Subjects

</Link>



<Link

to="/tasks"

style={itemStyle("/tasks")}

>

Tasks

</Link>



<Link

to="/progress"

style={itemStyle("/progress")}

>

Progress

</Link>

</nav>

</aside>

);

}

export default Sidebar;