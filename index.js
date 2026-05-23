const btnEl=document.getElementById('btn')

const birthdayEl=document.getElementById('birthday')







btnEl.addEventListener("click",calculateage)











 const result=document.getElementById('result')

function calculateage(){
  const birthdayvalue=birthdayEl.value;





function gatage(birthdayvalue){
    const currentdate =new Date();
    const birthdaydate=new Date(birthdayvalue);
    let age = currentdate.getFullYear()-birthdaydate.getFullYear();
const month = currentdate.getMonth()-birthdaydate.getMonth();


    if (month<0 || (month===0 && currentdate.getDate()< birthdaydate.getDate())){ 
       age--  
    }
   
return age;
}




  if(birthdayvalue ===""){
       alert('please enter your birthday')
  }
 
  else  {
  const age = gatage(birthday.value)

 result.innerText=`  ${age> 1 ? `you are ${age} years`:`the child is ${age} year` } old` ;
  }
}

























// const display = document.getElementById('display');

//  function OpenToDisplay (input) 
// {
//     display.value += input;

// }

// function ClearDisplay(){
//     display.value='';
// }

// function calculate()
// {
//     try{
//         display.value=eval(display.value);
//     }
//      catch(error){ 
//      display.value=('Error');
//       }
// } 
