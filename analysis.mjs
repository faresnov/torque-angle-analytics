const round=n=>Math.round(n*1000)/1000;
function update(s,x){s.n++;let d=x-s.mean;s.mean+=d/s.n;s.m2+=d*(x-s.mean);s.min=Math.min(s.min,x);s.max=Math.max(s.max,x);}
function finish(s){return {min:s.min,max:s.max,sd:s.n>1?round(Math.sqrt(Math.max(0,s.m2/(s.n-1)))):null};}
function deviation(x,min,max){return x<min?round(x-min):x>max?round(x-max):0;}
export function analyze({specs,measurements}){
 for(const [joint,s] of Object.entries(specs)){if(![s.torqueMin,s.torqueMax,s.angleMin,s.angleMax].every(Number.isFinite)||s.torqueMin>s.torqueMax||s.angleMin>s.angleMax)throw Error('Invalid specification: '+joint);}
 const result=new Map(),unknown=[],classified=[];const seen=new Set();
 for(const m of measurements){
  if(!m.id||!m.joint||![m.torque,m.angle].every(Number.isFinite))throw Error('Invalid measurement');if(seen.has(m.id))throw Error('Duplicate measurement ID');seen.add(m.id);
  if(!Object.hasOwn(specs,m.joint)){unknown.push(m.id);classified.push({id:m.id,joint:m.joint,classification:'unknown',torqueDeviation:null,angleDeviation:null});continue;}const s=specs[m.joint];
  if(!result.has(m.joint))result.set(m.joint,{joint:m.joint,total:0,within:0,torqueOnly:0,angleOnly:0,both:0,torqueSum:0,angleSum:0,torqueStats:{n:0,mean:0,m2:0,min:Infinity,max:-Infinity},angleStats:{n:0,mean:0,m2:0,min:Infinity,max:-Infinity}});
  const d=result.get(m.joint),t=m.torque<s.torqueMin||m.torque>s.torqueMax,a=m.angle<s.angleMin||m.angle>s.angleMax;d.total++;d.torqueSum+=m.torque;d.angleSum+=m.angle;update(d.torqueStats,m.torque);update(d.angleStats,m.angle);classified.push({id:m.id,joint:m.joint,classification:t&&a?'both':t?'torqueOnly':a?'angleOnly':'within',torqueDeviation:deviation(m.torque,s.torqueMin,s.torqueMax),angleDeviation:deviation(m.angle,s.angleMin,s.angleMax)});if(t&&a)d.both++;else if(t)d.torqueOnly++;else if(a)d.angleOnly++;else d.within++;
 }
 return {unknown,measurements:classified,groups:[...result.values()].sort((a,b)=>a.joint.localeCompare(b.joint)).map(({torqueSum,angleSum,torqueStats,angleStats,...d})=>({...d,torqueStats:finish(torqueStats),angleStats:finish(angleStats),withinPercent:Math.round(d.within/d.total*10000)/100,meanTorque:Math.round(torqueSum/d.total*1000)/1000,meanAngle:Math.round(angleSum/d.total*1000)/1000}))};
}