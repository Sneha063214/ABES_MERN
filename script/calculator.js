
function input() {
    n1 = Number(prompt("Enter first number:"));
    n2 = Number(prompt("Enter second number:"));
    op = prompt("Enter operator (+, -, *, /):");

}
function addition(n1,n2){
    return n1+n2;
}
function subtraction(n1,n2){
    return n1-n2;
}
function multiplication(n1,n2){
    return n1*n2;
}
function division(n1,n2){
    return n1/n2;
}

function calculate() {
 var result;
    switch(op) {
       case "+":
            result=addition(n1,n2);
            break;

        case "-":
            result=subtraction(n1,n2);
            break;

        case "*":
            result=multiplication(n1,n2);
            break;

        case "/":
        if(n2===0) {
                result="INVALID : 0 CANNOT BE DENOMINATOR!";
        }
        else{
                result=division(n1,n2);
        }
            break;
        default:
            result="Invalid Operator!";
    }

    return result;
}
