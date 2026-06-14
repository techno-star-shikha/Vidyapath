import Card from "./Card";

function LatestPlanCard({plan,riskClass}){

if(!plan)return null;

return(
<Card>
<h2>Latest Plan</h2>

<p>
<b>Date:</b> {plan.date}
</p>

<p>
<b>Confidence:</b> {plan.confidence}
</p>

<p>
<b>Risk:</b>{" "}
<span className={riskClass(plan.risk)}>
{plan.risk}
</span>
</p>

</Card>
);

}

export default LatestPlanCard;