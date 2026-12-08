// Sort by visual rows, then by reading/DOM order, even in RTL.
export function orderRevealItems(items, tolerance=8){
 const sorted=[...items].sort((a,b)=>a.top-b.top||a.index-b.index);
 const rows=[];
 for(const item of sorted){
  const row=rows[rows.length-1];
  if(row&&item.top-row[0].top<=tolerance)row.push(item);
  else rows.push([item]);
 }
 return rows.flatMap(row=>row.sort((a,b)=>a.index-b.index));
}
export function revealDelay(index,stagger=.085,max=.34){return Math.min(Math.max(0,index)*stagger,max);}
