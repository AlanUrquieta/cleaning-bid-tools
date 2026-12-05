export function estimate({area,speed,visits,labor,supplies,overhead,margin}) {
 const bounds=[[area,1,100000000],[speed,1,1000000],[visits,.01,100],[labor,0,10000],[supplies,0,10000000],[overhead,0,10000000],[margin,0,95]];
 if(bounds.some(([v,min,max])=>!Number.isFinite(v)||v<min||v>max)) throw new RangeError('Invalid estimate inputs');
 const hours=area/speed*visits*52/12;
 const cost=hours*labor+supplies+overhead;
 const quote=Math.max(0,Math.ceil(cost/(1-margin/100)*100-1e-8)/100);
 return {hours,cost,quote,profit:quote-cost,perVisit:quote/(visits*52/12),annual:quote*12};
}
