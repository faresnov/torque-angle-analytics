export function analyze({specs,measurements}){
 for(const [joint,s] of Object.entries(specs)){if(![s.torqueMin,s.torqueMax,s.angleMin,s.angleMax].every(Number.isFinite)||s.torqueMin>s.torqueMax||s.angleMin>s.angleMax)throw Error('Invalid specification: '+joint);}
 const result=new Map(),unknown=[];const seen=new Set();
 for(const m of measurements){
  if(!m.id||!m.joint||![m.torque,m.angle].every(Number.isFinite))throw Error('Invalid measurement');if(seen.has(m.id))throw Error('Duplicate measurement ID');seen.add(m.id);
  if(!Object.hasOwn(specs,m.joint)){unknown.push(m.id);continue;}const s=specs[m.joint];
  if(!result.has(m.joint))result.set(m.joint,{joint:m.joint,total:0,within:0,torqueOnly:0,angleOnly:0,both:0,torqueSum:0,angleSum:0});
  const d=result.get(m.joint),t=m.torque<s.torqueMin||m.torque>s.torqueMax,a=m.angle<s.angleMin||m.angle>s.angleMax;d.total++;d.torqueSum+=m.torque;d.angleSum+=m.angle;if(t&&a)d.both++;else if(t)d.torqueOnly++;else if(a)d.angleOnly++;else d.within++;
 }
 return {unknown,groups:[...result.values()].sort((a,b)=>a.joint.localeCompare(b.joint)).map(({torqueSum,angleSum,...d})=>({...d,withinPercent:Math.round(d.within/d.total*10000)/100,meanTorque:Math.round(torqueSum/d.total*1000)/1000,meanAngle:Math.round(angleSum/d.total*1000)/1000}))};
}