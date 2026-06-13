function TaskCard({

  topic,

  hours,

  status,

  deadline,

  onComplete

}) {

  return (

    <div

      style={{

        background:

        "rgba(255,255,255,.05)",

        backdropFilter:

        "blur(18px)",

        border:

        "1px solid rgba(255,255,255,.08)",

        borderRadius:"20px",

        padding:"22px",

        marginBottom:"20px",

        boxShadow:

        "0 20px 40px rgba(0,0,0,.25)",

        transition:".25s"

      }}

    >


      <div

        style={{

          display:"flex",

          justifyContent:

          "space-between",

          alignItems:"center"

        }}

      >


        <h2

          style={{

            margin:0,

            color:"#ffffff"

          }}

        >

          {topic}

        </h2>


        <input

          type="checkbox"

          onChange={onComplete}

          style={{

            transform:"scale(1.5)"

          }}

        />

      </div>



      <br />



      <div

        style={{

          color:"#94a3b8"

        }}

      >

        ⏳ {hours} hrs

      </div>



      <div

        style={{

          color:"#94a3b8",

          marginTop:"8px"

        }}

      >

        📅 {deadline}

      </div>



      <div

        style={{

          marginTop:"15px",

          display:"inline-block",

          background:

          status==="completed"

          ? "#22c55e"

          : "#f59e0b",

          padding:

          "6px 14px",

          borderRadius:"999px",

          fontWeight:"600"

        }}

      >

        {status}

      </div>


    </div>

  );

}

export default TaskCard;