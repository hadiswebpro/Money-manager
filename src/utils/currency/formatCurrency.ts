const KEY="moneta.language.v1";function isPersian(){try{return typeof window!=="undefined"&&window.localStorage.getItem(KEY)==="fa";}catch{return false;}}
export function formatCurrency(amount:number):string{const fa=isPersian();const formatted=new Intl.NumberFormat(fa?"fa-IR":"en-US",{maximumFractionDigits:0}).format(amount);return fa?formatted+" تومان":formatted+" Toman";}
export function formatNumber(value:number):string{return new Intl.NumberFormat(isPersian()?"fa-IR":"en-US",{maximumFractionDigits:2}).format(value);}
