import { useEffect, useState } from "react";
import axios from "axios";

import { getLatestPlan } from "../api/studyplanApi";
import { getProgress } from "../api/progressApi";

import StatCard from "../components/StatCard";

import "./dashboard.css";

function Dashboard() {

  const userId = "698579cbefbf271b6d5933d0";

  const [loading, setLoading] = useState(false);

  const [plan, setPlan] = useState(null);

  const [progress, setProgress] = useState(null);



  useEffect(() => {

    getLatestPlan(userId)

      .then(async (res) => {

        if (res.data && res.data.tasks?.length > 0) {

          setPlan(res.data);

        }

        else {

          await axios.post(

            `http://localhost:5000/api/study-plans/generate-plan/${userId}`

          );

          const newRes = await axios.get(

            `http://localhost:5000/api/study-plans/latest/${userId}`

          );

          setPlan(newRes.data);

        }

      })

      .catch(err => console.error(err));



    getProgress(userId)

      .then(res => setProgress(res.data))

      .catch(err => console.error(err));



  }, []);




  const riskClass = (risk) => {

    if (risk === "HIGH") return "risk-high";

    if (risk === "MEDIUM") return "risk-medium";

    return "risk-low";

  };



  const generatePlan = async () => {

    if (loading) return;

    try {

      setLoading(true);

      await axios.post(

        `http://localhost:5000/api/study-plans/generate-plan/${userId}`

      );


      const res = await axios.get(

        `http://localhost:5000/api/study-plans/latest/${userId}`

      );


      setPlan(res.data);

      alert("New Plan Generated");

    }

    catch (err) {

      console.error(err);

    }

    finally {

      setLoading(false);

    }

  };



  const replan = async () => {

    try {

      setLoading(true);

      await axios.post(

        `http://localhost:5000/api/study-plans/generate-plan/${userId}`

      );


      const res = await axios.get(

        `http://localhost:5000/api/study-plans/latest/${userId}`

      );


      setPlan(res.data);

      alert("Replanned Successfully");

    }

    catch (err) {

      console.error(err);

    }

    finally {

      setLoading(false);

    }

  };




  return (

    <div className="dashboard">

      {loading && (

        <div className="overlay">

          Generating new plan...

        </div>

      )}



      <div className="header">

        Vidyapath Dashboard

      </div>



      <div className="container">



        <div className="actions">

          <button

            onClick={generatePlan}

            disabled={loading}

          >

            {

              loading

                ? "Generating..."

                : "Generate Plan"

            }

          </button>



          <button

            onClick={replan}

            disabled={loading}

            className="replan-btn"

          >

            Replan

          </button>

        </div>




        {

          plan && (

            <div className="card">

              <h2>

                Latest Plan

              </h2>


              <p>

                <b>Date:</b>

                {" "}

                {plan.date}

              </p>



              <p>

                <b>Confidence:</b>

                {" "}

                {plan.confidence}

              </p>



              <p>

                <b>Risk:</b>

                {" "}

                <span className={riskClass(plan.risk)}>

                  {plan.risk}

                </span>

              </p>

            </div>

          )

        }




        {

          progress && (

            <div className="grid">

              <StatCard

                title="Completed"

                value={progress.completed}

              />


              <StatCard

                title="Pending"

                value={progress.pending}

              />


              <StatCard

                title="Missed"

                value={progress.missed}

              />


              <StatCard

                title="Confidence"

                value={progress.avgConfidence}

              />

            </div>

          )

        }




        {

          plan && (

            <div className="card task-list">

              <h2>

                Today's Tasks

              </h2>



              {

                plan.tasks.map((t, i) => (

                  <div

                    key={i}

                    className="task-item"

                  >

                    <input

                      type="checkbox"

                      onChange={async (e) => {

                        if (e.target.checked) {

                          try {

                            await axios.post(

                              "http://localhost:5000/api/tasks/mark-complete",

                              {

                                taskId:

                                  t.taskId?._id

                              }

                            );

                          }

                          catch (err) {

                            console.error(err);

                          }

                        }

                      }}

                    />



                    <span>

                      {

                        t.taskId?.topic

                        ||

                        "Task"

                      }

                    </span>



                    <span>

                      {

                        t.allocatedHours

                      }

                      {" "}hrs

                    </span>

                  </div>

                ))

              }

            </div>

          )

        }



      </div>

    </div>

  );

}

export default Dashboard;