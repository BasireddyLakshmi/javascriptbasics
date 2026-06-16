//let heading=document.getElementsByTagName("h1")
//console.log(heading)
//heading[1].innerHTML="bye bye"
/*const change =() =>
{
    let heading=document.getElementsByTagName("hlo")
//console.log(heading)
hlo.innerHTML="bye bye"
hlo.style.backgroundColor = "blue"
hlo.style.color="red"
}*/
function changecolor()
{
    let ch=document.getElementsByTagName("hlo")
    let col="0123456789ABCDEF";
    let co="#";
    for(let i=0;i<6;i++)
    {
        co+=col[Math.floor(random()*16)];
    }
    hlo.style.color="co"
}