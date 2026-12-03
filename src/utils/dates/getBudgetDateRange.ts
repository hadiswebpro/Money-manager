import type { Budget } from "../../types";
export interface BudgetDateRange { startDate:string; endDate:string; }
function isoLocal(date:Date):string { const year=date.getFullYear();const month=String(date.getMonth()+1).padStart(2,"0");const day=String(date.getDate()).padStart(2,"0");return `${year}-${month}-${day}`; }
function parseLocal(value:string):Date { const [year,month,day]=value.split("-").map(Number);return new Date(year,month-1,day); }
export function getBudgetDateRange(budget:Budget,now=new Date()):BudgetDateRange {
 const anchor=parseLocal(budget.startDate);
 if(budget.period==="custom") return {startDate:budget.startDate,endDate:budget.endDate??isoLocal(now)};
 if(budget.period==="weekly") {
  const days=Math.max(0,Math.floor((now.getTime()-anchor.getTime())/86400000));
  const start=new Date(anchor);start.setDate(start.getDate()+Math.floor(days/7)*7);
  const end=new Date(start);end.setDate(end.getDate()+6);
  return {startDate:isoLocal(start),endDate:isoLocal(end)};
 }
 const start=new Date(now.getFullYear(),now.getMonth(),1);
 if(start<anchor) return {startDate:budget.startDate,endDate:isoLocal(new Date(anchor.getFullYear(),anchor.getMonth()+1,0))};
 return {startDate:isoLocal(start),endDate:isoLocal(new Date(now.getFullYear(),now.getMonth()+1,0))};
}
