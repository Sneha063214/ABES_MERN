
function input(){

        roll=prompt("enter roll no: ");
        name1=prompt("enter name : ");

        s1=prompt("enter sub1 : ");
        s2=prompt("enter sub2 : ");

        m1=Number(prompt("enter marks for "+s1+" : "));
        m2=Number(prompt("enter marks for "+s2+" : "));
  
} 
  
  function calcAvg(){
         var avg=(m1+m2)/2;
            if(avg>=75 && avg<=100){
                grade= "Distinction !!";
            }
            else if (avg>=60 && avg<=74){
                grade="A"
            }
            else if (avg>=50 && avg<=59){
                grade="B"
            }
            else if (avg>=35 && avg<=49){
                grade="C"
            }
            else{
                grade= "FAIL !"
            }
           return grade; 
            
 }
