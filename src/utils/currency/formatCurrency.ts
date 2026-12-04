const PERSIAN_KEY = "moneta.language.v1";
function isPersian(){try{return window.localStorage.getItem(PERSIAN_KEY)==="fa";}catch{return false;}}
export function formatCurrency(amount:number):string{const fa=isPersian();const formatted=new Intl.NumberFormat(fa?"fa-IR":"en-US",{maximumFractionDigits:0}).format(amount);return fa?formatted+" تومان":formatted+" Toman";}
