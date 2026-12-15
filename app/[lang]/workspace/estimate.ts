export function estimate(inputs:string[]){
 const [q,p,c,f,cash]=inputs.map((x,i)=>i?(/^\d{1,7}([.,]\d{1,2})?$/.test(x)?Math.round(Number(x.replace(',','.'))*100):null):(/^\d{1,6}$/.test(x)?Number(x):null));
 return {sales:q!==null&&p!==null?q*p:null,
 balance:q!==null&&p!==null&&c!==null&&f!==null?q*(p-c)-f:null,
 units:p===null||c===null||f===null?null:p>c?Math.ceil(f/(p-c)):-1,cash};
}