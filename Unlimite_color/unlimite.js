const randomColor=function ()
{
    const hex="0123456789ABCDEF"
    let color="#"
    for(let i=0;i<6;i++)
    {
        color +=hex[Math.floor(Math.random()*16)]
    }
    return color;
}
let  intevelId
const startchagingColr=function()
{
    if(!intevelId)
    {

        intevelId= setInterval(ChangBgColor,1000)
    }
    function ChangBgColor()
    {
     document.body.style.backgroundColor=randomColor()
     }
}

const stopchangColor=function()
{
    clearInterval(intevelId);
    intevelId=null
}
document.querySelector("#start").addEventListener('click',startchagingColr)
document.querySelector("#stop").addEventListener('click',stopchangColor)