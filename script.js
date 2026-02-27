let input=document.getElementById('inputBox');
let buttons= document.querySelectorAll('button');
let string="";
let  arr= Array.from(buttons);

arr.forEach(button =>{ 
    button.addEventListener('click',(e)=>{
        const buttonText = e.target.innerHTML;

        if(buttonText =='='){
            try{
            string=String(eval(string));
            input.value=string;
        } catch (err0r){
            input.value ="error";
            string="";
        }
    }
        else if(buttonText =='AC'){
            string="";
            input.value=string;
        } 
        else if(buttonText =='DEL'){
             string =string.substring( 0,string.length-1);
             input.value =string;
        }
        else{
             string += buttonText;
             input.value= string;
        }
    })
})