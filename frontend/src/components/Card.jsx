function Card({ children }) {

  return (

    <div

      style={{

        background:

        "rgba(255,255,255,.05)",

        backdropFilter:

        "blur(18px)",

        border:

        "1px solid rgba(255,255,255,.08)",

        borderRadius:

        "24px",

        padding:

        "28px",

        marginBottom:

        "24px",

        boxShadow:

        "0 20px 50px rgba(0,0,0,.25)",

        transition:

        "all .25s ease"

      }}

    >

      {children}

    </div>

  );

}

export default Card;