import Card from "./Card";

function StatCard({

  title,

  value

}) {

  return (

    <Card>

      <div

        style={{

          color:"#94a3b8",

          fontSize:"15px",

          marginBottom:"15px"

        }}

      >

        {title}

      </div>



      <div

        style={{

          fontSize:"42px",

          fontWeight:"800",

          color:"#ffffff"

        }}

      >

        {value}

      </div>

    </Card>

  );

}

export default StatCard;