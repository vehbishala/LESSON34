// function printNames(){
//     document.write("Emir");
//     document.write("<br>");
//     setTimeout(function(){document.write("Etnik")}, 3000);
//     document.write("Veron");
// }



var colors = ['red','green','blue','purple'];

function changeBgColor(){
    document.querySelector('body').style.background=
    colors[Math.floor(Math.random()*colors.length)];
}

var names=['vehbi','bakir','veron']

function changeNames(){
    document.querySelector('body').innerHTML=
    names[Math.floor(Math.random()*names.length)];
}

setInterval(changeBgColor,1000)
setInterval(changeNames,1000)


