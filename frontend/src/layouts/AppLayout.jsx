import Sidebar from "../components/Sidebar";

function AppLayout({ children }) {

  return (

    <div

      style={{

        minHeight:"100vh",

        display:"flex",

        background:

        "linear-gradient(135deg,#020617,#071227,#111827)",

        color:"white"

      }}

    >

      <Sidebar />


      <main

        style={{

          flex:1,

          minWidth:0,

          width:"100%",

padding:"30px 30px 30px 240px",
boxSizing:"border-box",
minHeight:"100vh",

          overflowX:"hidden",

          overflowY:"auto"

        }}

      >

        {children}

      </main>

    </div>

  );

}

export default AppLayout;