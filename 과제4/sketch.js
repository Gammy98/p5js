let skinColor;
let hairColor;
let eyeColor;
let mouthColor;
let shirtColor;
let backgroundColor;
let silverColor;
let blushColor;

function setup() {
    createCanvas(600, 400);

    skinColor = color(255, 220, 180);
    hairColor = color(0);
    eyeColor = color(0);
    mouthColor = color(220, 50, 50);
    shirtColor = color(70, 130, 180);
    backgroundColor = color(230);
    silverColor = color(192, 192, 192);
    blushColor = color(255, 100, 100);

    noStroke();
    angleMode(DEGREES);
}

function draw() {
    background(backgroundColor);

    const cx = width / 2;
    const cy = height / 2;

    // 1. 애니메이션 값 계산
    let headShake = sin(frameCount * 5) * 4;
    let pupilOffsetX = constrain(map(mouseX, 0, width, -4, 4), -4, 4);
    let pupilOffsetY = constrain(map(mouseY, 0, height, -3, 3), -3, 3);

    let blushValue = sin(frameCount * 2);
    let blushAlpha = map(blushValue, -1, 1, 0, 70);

    push();
    translate(headShake, 0);

    // 몸통
    fill(shirtColor);
    const shoulderWidth = width * 0.7;
    const bodyHeight = height * 0.5;
    rect(cx - shoulderWidth / 2, cy + 120, shoulderWidth, bodyHeight, 20, 20, 0, 0);

    //목
    fill(skinColor);
    const neckWidth = 60;
    const neckHeight = 50;
    rect(cx - neckWidth / 2, cy + 80, neckWidth, neckHeight);

    //목걸이
    noFill();
    stroke(silverColor);
    strokeWeight(4);
    arc(cx, cy + 120, 80, 50, 0, 180);
    noStroke();

    //얼굴
    const headWidth = 180;
    const headHeight = 230;
    fill(skinColor);
    ellipse(cx, cy, headWidth, headHeight);

    // 머리카락
    fill(hairColor);
    arc(cx, cy - 35, headWidth, headHeight - 50, 180, 360);
    const numtri = 8;
    const triwidth = 20;
    const triheight = 30;
    const topy = 150;
    const bottomy = topy + triheight;
    for (let i = 0; i < numtri; i++) {
        const startx = 220 + i * triwidth;
        triangle(startx, topy, startx + triwidth, topy, startx + triwidth / 2, bottomy);
    }

    //귀
    fill(skinColor);
    const earSize = 40;
    ellipse(cx - headWidth / 2, cy + 10, earSize / 2, earSize);
    ellipse(cx + headWidth / 2, cy + 10, earSize / 2, earSize);

    fill(blushColor.levels[0], blushColor.levels[1], blushColor.levels[2], blushAlpha);
    ellipse(cx - 50, cy + 30, 40, 25);
    ellipse(cx + 50, cy + 30, 40, 25);

    //눈
    const eyeOffset = 45;
    const eyeY = cy - 10;
    const eyeSize = 25;
    const pupilSize = 12;

    if (frameCount % 180 < 10) {
        stroke(hairColor);
        strokeWeight(3);
        line(cx - eyeOffset - 12, eyeY, cx - eyeOffset + 12, eyeY);
        line(cx + eyeOffset - 12, eyeY, cx + eyeOffset + 12, eyeY);
        noStroke();
    } else {
        fill(255);
        ellipse(cx - eyeOffset, eyeY, eyeSize, eyeSize);
        ellipse(cx + eyeOffset, eyeY, eyeSize, eyeSize);

        fill(eyeColor);
        ellipse(cx - eyeOffset + pupilOffsetX, eyeY + pupilOffsetY, pupilSize, pupilSize);
        ellipse(cx + eyeOffset + pupilOffsetX, eyeY + pupilOffsetY, pupilSize, pupilSize);
    }

    // 눈썹
    noFill();
    stroke(hairColor);
    strokeWeight(6);
    arc(cx - eyeOffset, cy - 25, 30, 20, 180, 360);
    arc(cx + eyeOffset, cy - 25, 30, 20, 180, 360);
    noStroke();let targetColor1;
    let targetColor2;

    function setup() {
        createCanvas(600, 400);

        colorMode(HSB, 360, 100, 100);

        targetColor1 = color(100, 100, 37);
        targetColor2 = color(180, 100, 50);
    }

    function draw() {
        let lerpAmt = (sin(frameCount * 0.02) + 1) / 2;
        let bgColor = lerpColor(targetColor1, targetColor2, lerpAmt);
        background(bgColor);

        let offsetX = cos(frameCount * 0.05) * 5;

        let bodyWidthChange = sin(frameCount * 0.03) * 20;
        let bodyW = 250 + bodyWidthChange;

        stroke(0);
        strokeWeight(5);
        rect(140 + offsetX, 180, bodyW, 150);

        stroke(0);
        triangle(85 + offsetX, 275, 140 + offsetX, 275, 140 + offsetX, 180);

        let headColorHue = map(sin(frameCount * 0.05), -1, 1, 0, 300);
        fill(headColorHue, 100, 50);
        rect(60 + offsetX, 270, 65, 85);

        fill('#ff0000');
        rect(60 + offsetX, 350, 65, 10);

        fill('#FF8000');
        stroke(0);
        strokeWeight(3);
        rect(60 + offsetX, 250, 10, 40);

        fill('#800080');
        rect(130 + offsetX + bodyWidthChange, 182, 10, 93);

        let tailYOffset = sin(frameCount * 0.1) * 15;
        fill('#333333');
        stroke(0);
        strokeWeight(3);
        ellipse(430 + offsetX + bodyWidthChange, 185 + tailYOffset, 150, 10);

        fill(220);
        stroke(0);
        strokeWeight(3);
        rect(140 + offsetX, 180, 30, 210);
        rect(200 + offsetX, 330, 30, 60);
        rect(300 + offsetX + bodyWidthChange, 180, 30, 210);
        rect(360 + offsetX + bodyWidthChange, 330, 30, 60);

        fill(0);
        rect(200 + offsetX, 180, 100, 70);
        triangle(230 + offsetX, 330, 170 + offsetX, 250, 170 + offsetX, 330);

        rect(200 + offsetX, 340, 30, 40);
        rect(340 + offsetX + bodyWidthChange, 280, 50, 40);

        //saveGif('my_abstract_animation', 10);
        //이걸로저장불가..
    }

    // 코
    fill(180, 140, 110);
    const noseWidth = 20;
    const noseHeight = 30;
    triangle(cx, cy + 30, cx - noseWidth / 2, cy + 5, cx + noseWidth / 2, cy + 5);

    // 입
    const mouthWidth = 60;
    if (frameCount < 300) {
        fill(mouthColor);
        const mouthHeight = 10;
        ellipse(cx, cy + 60, mouthWidth, mouthHeight);
    } else {
        noFill();
        stroke(mouthColor);
        strokeWeight(4);
        arc(cx, cy + 55, mouthWidth, 30, 0, 180);
        noStroke();
    }
    pop();
}