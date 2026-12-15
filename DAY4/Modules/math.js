//named export can be multiple

export const pi=3.14;

export function add(a,b){
    return a+b;
}
//only one default export can be there in one module

const area=(r)=>Math.PI*r*r

export default area;