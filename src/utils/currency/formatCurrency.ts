export function formatCurrency(amount:number):string{return new Intl.NumberFormat("en-US",{maximumFractionDigits:0}).format(amount)+" Toman";}
