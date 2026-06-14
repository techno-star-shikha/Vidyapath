import Button from "./Button";

function Hero({

  loading,

  generatePlan,

  replan,

  progress

}) {

  return (

    <div

      style={{

        position:"relative",

        overflow:"hidden",

        padding:"60px",

        borderRadius:"40px",

        marginBottom:"40px",

        background:

        "rgba(255,255,255,.04)",

        backdropFilter:

        "blur(25px)",

        boxShadow:

        "0 30px 80px rgba(0,0,0,.35)"

      }}

    >



      {/* BLUE GLOW */}


      <div

        style={{

          position:"absolute",

          width:"450px",

          height:"450px",

          borderRadius:"50%",

          background:

          "rgba(59,130,246,.18)",

          filter:

          "blur(140px)",

          top:"-150px",

          right:"-150px"

        }}

      />



      <div

        style={{

          position:"relative",

          zIndex:2

        }}

      >


        <div

          style={{

            color:"#60a5fa",

            fontWeight:"700",

            letterSpacing:"2px",

            marginBottom:"15px"

          }}

        >

          AI POWERED STUDY PLANNER

        </div>




        <h1

          style={{

            fontSize:"72px",

            margin:"0",

            fontWeight:"900",

            lineHeight:"1"

          }}

        >

          Vidyapath

        </h1>




        <p

          style={{

            fontSize:"24px",

            color:"#94a3b8",

            marginTop:"25px",

            maxWidth:"650px",

            lineHeight:"1.6"

          }}

        >

          Adaptive study planning,

          progress tracking

          and AI generated schedules

          built for ambitious students.

        </p>




        <div

          style={{

            display:"flex",

            gap:"18px",

            marginTop:"40px"

          }}

        >

          <Button

            onClick={generatePlan}

            disabled={loading}

          >

            {

              loading

              ?

              "Generating..."

              :

              "Generate Plan"

            }

          </Button>



          <Button

            onClick={replan}

            disabled={loading}

          >

            Replan

          </Button>

        </div>





        {

          progress &&

          (

          <div

            style={{

              display:"flex",

              gap:"50px",

              marginTop:"55px"

            }}

          >

            <div>

              <div

                style={{

                  color:"#64748b"

                }}

              >

                Completed

              </div>

              <h1>

                {

                  progress.completed

                }

              </h1>

            </div>



            <div>

              <div

                style={{

                  color:"#64748b"

                }}

              >

                Pending

              </div>

              <h1>

                {

                  progress.pending

                }

              </h1>

            </div>



            <div>

              <div

                style={{

                  color:"#64748b"

                }}

              >

                Confidence

              </div>

              <h1>

                {

                  progress.avgConfidence

                }

              </h1>

            </div>

          </div>

          )

        }

      </div>

    </div>

  );

}

export default Hero;