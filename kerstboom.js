const canvas = document.getElementById("canvas");
const g = canvas.getContext("2d");

function triangle(x1, y1, x2, y2, x3, y3, color) {
    g.fillStyle = color;
    g.beginPath();
    g.moveTo(x1, y1);
    g.lineTo(x2, y2);
    g.lineTo(x3, y3);
    g.closePath();
    g.fill();
}

g.fillStyle = "brown";
g.fillRect(375, 450, 50, 120);

triangle(400, 100, 250, 300, 550, 300, "green");  
triangle(400, 180, 220, 380, 580, 380, "green");  
triangle(400, 260, 190, 460, 610, 460, "green");  

g.fillStyle = "yellow";
g.beginPath();
g.arc(400, 88, 15, 0, Math.PI * 2);
g.closePath();
g.fill();

function ball(x, y, r, color) {
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fillStyle = color;
    g.fill();
}

ball(550, 309, 10, "red");
ball(190, 468, 10, "blue");
ball(220, 390, 10, "yellow");
ball(608, 469, 10, "green");
ball(250, 310, 10, "orange");
ball(580, 390, 10, "purple");
ball(300, 280, 10, "pink");
ball(500, 280, 10, "cyan");
ball(400, 200, 10, "magenta");
ball(400, 400, 10, "lime");
ball(450, 350, 10, "teal");
ball(350, 350, 10, "navy");


const dx = 350;


g.fillStyle = "gray";
g.fillRect(300 + dx, 300, 200, 200);

triangle(280 + dx, 300, 520 + dx, 300, 400 + dx, 200, "brown");

g.fillStyle = "white";
g.fillRect(330 + dx, 330, 50, 50);

g.fillStyle = "white";
g.fillRect(420 + dx, 330, 50, 50);

function ball2(x, y, r, color) {
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fillStyle = color;
    g.fill();
}

ball2(330 + dx, 300, 7, "red");
ball2(360 + dx, 300, 7, "yellow");
ball2(390 + dx, 300, 7, "green");
ball2(420 + dx, 300, 7, "blue");
ball2(450 + dx, 300, 7, "orange");
ball2(480 + dx, 300, 7, "red");
