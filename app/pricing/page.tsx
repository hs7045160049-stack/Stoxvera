const plans = [{name:"Free",price:"$0"},{name:"Premium",price:"$49/mo"},{name:"VIP",price:"$149/mo"}];
export default function PricingPage(){
  return <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-4">{plans.map(p=><div key={p.name} className="glass p-6"><h3>{p.name}</h3><p>{p.price}</p></div>)}</div>;
}
