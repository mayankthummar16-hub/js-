const button=document.querySelectorAll('.button')


button.forEach(function (button)
{
    button.addEventListener('click',function(e){

        console.log(e)
        console.log(e.target.id)
        if(e.target.id=="grey")
        {
            
            document.body.style.backgroundColor="grey"
        }
        if(e.target.id=="yellow")
        {
            document.body.style.backgroundColor="yellow"
        }
        if(e.target.id==="blue")
        {
            document.body.style.backgroundColor="blue"
        }
        if(e.target.id==="white")
        {
            document.body.style.backgroundColor="white"
        }
    })
})
// body.style.color=" "
