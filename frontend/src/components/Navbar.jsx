import { Link, useLocation } from "react-router-dom";

function Navbar() {

  const location = useLocation();

  const navStyle = {
    display: "flex",
    justifyContent: "center",
    gap: "20px",

    padding: "20px",

    position: "sticky",

    top: 0,

    zIndex: 100,

    backdropFilter: "blur(20px)",

    background: "rgba(15,23,42,0.55)",

    borderBottom: "1px solid rgba(255,255,255,0.08)"
  };


  const linkStyle = (path) => ({

    textDecoration: "none",

    color:

      location.pathname === path

      ? "#60a5fa"

      : "#cbd5e1",

    background:

      location.pathname === path

      ? "rgba(255,255,255,0.08)"

      : "transparent",

    padding: "12px 20px",

    borderRadius: "14px",

    fontWeight: "700",

    transition: ".25s"

  });



  return (

    <div style={navStyle}>


      <Link to="/" style={linkStyle("/")}>

        🏠 Dashboard

      </Link>



      <Link

        to="/subjects"

        style={linkStyle("/subjects")}

      >

        📚 Subjects

      </Link>



      <Link

        to="/tasks"

        style={linkStyle("/tasks")}

      >

        ✅ Tasks

      </Link>



      <Link

        to="/progress"

        style={linkStyle("/progress")}

      >

        📈 Progress

      </Link>

    </div>

  );

}

export default Navbar;