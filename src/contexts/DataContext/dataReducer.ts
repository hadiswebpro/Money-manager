import type {AppDataAction,AppDataState} from "./types";
export const initialAppDataState:AppDataState={transactions:[],wallets:[],categories:[
{id:"default-food",name:"Food & drinks",type:"expense",color:"#cd9390",icon:"🍜",isDefault:true,createdAt:"2026-01-01"},
{id:"default-transport",name:"Transport",type:"expense",color:"#365ea1",icon:"🚕",isDefault:true,createdAt:"2026-01-01"},
{id:"default-shopping",name:"Shopping",type:"expense",color:"#831a2e",icon:"🛍",isDefault:true,createdAt:"2026-01-01"},
{id:"default-bills",name:"Bills",type:"expense",color:"#b09f99",icon:"⌂",isDefault:true,createdAt:"2026-01-01"},
{id:"default-salary",name:"Salary",type:"income",color:"#72c6a2",icon:"↗",isDefault:true,createdAt:"2026-01-01"},
{id:"default-other-income",name:"Other income",type:"income",color:"#365ea1",icon:"✦",isDefault:true,createdAt:"2026-01-01"}
],transfers:[],budgets:[],goals:[],goalContributions:[],recurringTransactions:[]};
export function dataReducer(state:AppDataState,action:AppDataAction):AppDataState{
switch(action.type){
case"transactions/add":return{...state,transactions:[...state.transactions,action.payload]};
case"transactions/update":return{...state,transactions:state.transactions.map(x=>x.id===action.payload.id?action.payload:x)};
case"transactions/delete":return{...state,transactions:state.transactions.filter(x=>x.id!==action.payload)};
case"wallets/add":return{...state,wallets:[...state.wallets,action.payload]};
case"wallets/update":return{...state,wallets:state.wallets.map(x=>x.id===action.payload.id?action.payload:x)};
case"wallets/delete":return{...state,wallets:state.wallets.filter(x=>x.id!==action.payload)};
case"categories/add":return{...state,categories:[...state.categories,action.payload]};
case"categories/update":return{...state,categories:state.categories.map(x=>x.id===action.payload.id?action.payload:x)};
case"categories/delete":return{...state,categories:state.categories.filter(x=>x.id!==action.payload)};
case"transfers/add":return{...state,transfers:[...state.transfers,action.payload]};
case"transfers/delete":return{...state,transfers:state.transfers.filter(x=>x.id!==action.payload)};
case"budgets/add":return{...state,budgets:[...state.budgets,action.payload]};
case"budgets/update":return{...state,budgets:state.budgets.map(x=>x.id===action.payload.id?action.payload:x)};
case"budgets/delete":return{...state,budgets:state.budgets.filter(x=>x.id!==action.payload)};
case"goals/add":return{...state,goals:[...state.goals,action.payload]};
case"goals/update":return{...state,goals:state.goals.map(x=>x.id===action.payload.id?action.payload:x)};
case"goals/delete":return{...state,goals:state.goals.filter(x=>x.id!==action.payload),goalContributions:state.goalContributions.filter(x=>x.goalId!==action.payload)};
case"goalContributions/add":return{...state,goalContributions:[...state.goalContributions,action.payload]};
case"goalContributions/delete":return{...state,goalContributions:state.goalContributions.filter(x=>x.id!==action.payload)};
case"recurringTransactions/add":return{...state,recurringTransactions:[...state.recurringTransactions,action.payload]};
case"recurringTransactions/update":return{...state,recurringTransactions:state.recurringTransactions.map(x=>x.id===action.payload.id?action.payload:x)};
case"recurringTransactions/delete":return{...state,recurringTransactions:state.recurringTransactions.filter(x=>x.id!==action.payload)};
case"app/restore":return action.payload;case"app/reset":return initialAppDataState;default:return state;
}}
