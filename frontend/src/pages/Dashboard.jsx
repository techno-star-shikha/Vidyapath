import {useEffect,useState} from "react";
import axios from "axios";

import {getLatestPlan} from "../api/studyplanApi";
import {getProgress} from "../api/progressApi";

import Hero from "../components/Hero";
import LatestPlanCard from "../components/LatestPlanCard";
import TaskList from "../components/TaskList";

import "./dashboard.css";

function Dashboard(){

const userId="698579cbefbf271b6d5933d0";

const[loading,setLoading]=useState(false);
const[plan,setPlan]=useState(null);
const[progress,setProgress]=useState(null);

useEffect(()=>{

loadDashboard();

},[]);

const loadDashboard=async()=>{

try{

const planRes=await getLatestPlan(userId);

if(planRes.data&&planRes.data.tasks?.length>0){

setPlan(planRes.data);

}

else{

await axios.post(

`http://localhost:5000/api/study-plans/generate-plan/${userId}`

);

const newRes=await axios.get(

`http://localhost:5000/api/study-plans/latest/${userId}`

);

setPlan(newRes.data);

}

const progressRes=await getProgress(userId);

setProgress(progressRes.data);

}

catch(err){

console.error(err);

}

};

const riskClass=(risk)=>{

if(risk==="HIGH") return "risk-high";

if(risk==="MEDIUM") return "risk-medium";

return "risk-low";

};

const generatePlan=async()=>{

if(loading)return;

try{

setLoading(true);

await axios.post(

`http://localhost:5000/api/study-plans/generate-plan/${userId}`

);

const res=await axios.get(

`http://localhost:5000/api/study-plans/latest/${userId}`

);

console.log("NEW PLAN");

console.log(res.data);

setPlan(res.data);

alert("New Plan Generated");

}

catch(err){

console.error(err);

alert("Failed to generate plan");

}

finally{

setLoading(false);

}

};

const replan=async()=>{

if(loading)return;

try{

setLoading(true);

await axios.post(

`http://localhost:5000/api/study-plans/generate-plan/${userId}`

);

const res=await axios.get(

`http://localhost:5000/api/study-plans/latest/${userId}`

);

console.log("REPLANNED");

console.log(res.data);

setPlan(res.data);

alert("Plan Replanned");

}

catch(err){

console.error(err);

alert("Failed to replan");

}

finally{

setLoading(false);

}

};

return(

<div className="dashboard">

{

loading&&(

<div className="overlay">

Generating new plan...

</div>

)

}

<Hero

loading={loading}

generatePlan={generatePlan}

replan={replan}

progress={progress}

/>

<div

style={{

display:"grid",

gridTemplateColumns:"1fr 2fr",

gap:"30px",

marginTop:"30px",

width:"100%"

}}

>

<LatestPlanCard

plan={plan}

riskClass={riskClass}

/>

<TaskList

plan={plan}

/>

</div>

</div>

);

}

export default Dashboard;