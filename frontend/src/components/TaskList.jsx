import axios from "axios";
import Card from "./Card";

function TaskList({plan}){

if(!plan)return null;

return(
<Card>

<h2>Today's Tasks</h2>

{

plan.tasks.map((t,i)=>(

<div key={i} className="task-item">

<input
type="checkbox"
onChange={async(e)=>{

if(e.target.checked){

try{

await axios.post(
"http://localhost:5000/api/tasks/mark-complete",
{
taskId:t.taskId?._id
}
);

}

catch(err){

console.error(err);

}

}

}}
/>

<span>

{t.taskId?.topic||"Task"}

</span>

<span>

{t.allocatedHours} hrs

</span>

</div>

))

}

</Card>
);

}

export default TaskList;