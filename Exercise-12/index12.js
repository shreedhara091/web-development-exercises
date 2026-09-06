let rand = Math.random();
console.log(rand);
let box = document.getElementsByClassName("box");
if (rand < .2) {
    box[0].style.backgroundColor = "red";
    box[0].style.Color = "yellow";
    box[1].style.backgroundColor = "yellow";
    box[1].style.Color = "pink";
    box[2].style.backgroundColor = "white";
    box[2].style.Color = "black";
    box[3].style.backgroundColor = "green";
    box[3].style.Color = "yellow";
    box[4].style.backgroundColor = "blue";
    box[4].style.Color = "orange";
}
else if (rand < .4) {
    box[0].style.backgroundColor = "lightgreen";
    box[0].style.Color = "#FAEBD7";
    box[1].style.backgroundColor = "#7FFFD4";
    box[1].style.Color = "#F5F5DC";
    box[2].style.backgroundColor = "#8A2BE2";
    box[2].style.Color = "#DEB887";
    box[3].style.backgroundColor = "#5F9EA0";
    box[3].style.Color = "#7FFF00";
    box[4].style.backgroundColor = "#D2691E";
    box[4].style.Color = "#6495ED";
}
else if (rand < .6) {
    box[0].style.backgroundColor = "#DC143C";
    box[0].style.Color = "#00FFFF";
    box[1].style.backgroundColor = "#00008B";
    box[1].style.Color = "#DC143C";
    box[2].style.backgroundColor = "#008B8B";
    box[2].style.Color = "#A9A9A9";
    box[3].style.backgroundColor = "#8B008B";
    box[3].style.Color = "#FF8C00";
    box[4].style.backgroundColor = "#9932CC";
    box[4].style.Color = "#A0522D";
}
else if (rand < .8) {
    box[0].style.backgroundColor = "#87CEEB";
    box[0].style.Color = "#008080";
    box[1].style.backgroundColor = "#008080";
    box[1].style.Color = "#FF6347";
    box[2].style.backgroundColor = "#40E0D0";
    box[2].style.Color = "#EE82EE";
    box[3].style.backgroundColor = "#F5DEB3";
    box[3].style.Color = "#9ACD32";
    box[4].style.backgroundColor = "#F5F5F5";
    box[4].style.Color = "#DDA0DD";
}
else {
    box[0].style.backgroundColor = "#DDA0DD";
    box[0].style.Color = "#CD853F";
    box[1].style.backgroundColor = "#CD853F";
    box[1].style.Color = "#AFEEEE";
    box[2].style.backgroundColor = "#AFEEEE";
    box[2].style.Color = "#DA70D6";
    box[3].style.backgroundColor = "#DA70D6";
    box[3].style.Color = "#000080";
    box[4].style.backgroundColor = "#FFE4E1";
    box[4].style.Color = "#C71585";
}






