const form=document.querySelector('form')



form.addEventListener('submit',function(e)
{ 
    e.preventDefault();
    const height=parseInt(document.querySelector('#height').value)
    const weight=parseInt(document.querySelector('#weight').value)
    const result= document.querySelector("#results")
    

    if(height===' '|| height<0 || isNaN(height))
    {
            result.innerHTML=`Place Enter valid height `
    }
    else if(weight===' '|| weight<  0 || isNaN(weight))
    
    {
            result.innerHTML=`please  give  valid Weight `
    }
    else
    {
       const bmi= (weight/((height*height)/10000)).toFixed(2)
       // show the result 
       result.innerHTML=`<span>${bmi}</span>`
      
       if(bmi<=18.6)
       {
           
            const p1=document.querySelector('#under')
            const p2=document.querySelector('#normal')
            const p3=document.querySelector('#over')
                p1.style.color="red"
                p2.style.color="black"
                p3.style.color="black"
                
     }
    else if (bmi>=18.6 && bmi<=24.9){
           
             
            const p1=document.querySelector('#under')
            const p2=document.querySelector('#normal')
            const p3=document.querySelector('#over')
                
                p1.style.color="black"
                p2.style.color="green"
                p3.style.color="black"
       }
       else
       {
          const p1=document.querySelector('#under')
            const p2=document.querySelector('#normal')
            const p3=document.querySelector('#over')
                
                p1.style.color="black"
                p2.style.color="black"
                p3.style.color="yellow"

       }
    }
    })
 