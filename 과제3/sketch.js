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
    noStroke();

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