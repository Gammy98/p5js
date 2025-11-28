function setup() {
    createCanvas(600, 400);
    noLoop();
}

function draw() {
    background('#005f00');

    // 몸통
    stroke(0)
    strokeWeight(5);
    rect(140,180, 250, 150);

    //목
    stroke(0)
    triangle(85,275,140,275,140, 180)


    // 머리 (목 아래에 붙은 사각형)
    fill(0);
    rect(60,270, 65, 85);

    fill('#ff0000');
    rect(60,350,65,10);

    fill('#FF8000')
    stroke(0)
    strokeWeight(3);
    rect(60,250,10,40)

    fill('#800080');
    rect(130,182,10,93);

    //꼬리
    fill('#333333');
    stroke(0)
    strokeWeight(3);
    ellipse(430,185,150,10)




    // 다리
    fill(220);
    stroke(0)
    strokeWeight(3);
    rect(140, 180, 30, 210);
    rect(200, 330, 30, 60);
    rect(300, 180, 30, 210);
    rect(360, 330, 30, 60);

    // 얼룩
    fill(0);
    rect(200, 180, 100, 70);
    triangle(230, 330, 170, 250, 170, 330);


    // 다리 얼룩
    rect(200, 340, 30, 40);
    rect(340, 280, 50, 40);

}
