 
/* 

 const soma = (v1,v2) => {return v1+v2} 

 alert(soma(20,30)) 


 // Com um parametro não precisa do parentese 

 const soma1 = n => {return n } 

 // Quando não usar o return não precisa de chaves 

 const soma2 = n => n + 10 

 alert(soma2(2))      */ 



 // Arrow Function

 /*(a,b) => {
    return a+b 
 }

 (a,b) => a+b */ 


 let a=5;
 let b=10; 

 const c = (a,b) => a + b 

 alert (c(a,b)) 



 let d = (x,y) => {

    let op;
    if(x<=5) {
        op= x* y 
    } else {

        op= x+y 
    }

    return op; 
 }

 alert(d(a,b)) 

