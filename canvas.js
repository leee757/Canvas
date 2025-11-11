{\rtf1\ansi\ansicpg1252\cocoartf2709
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 function setup() \{\
  createCanvas(400, 400);\
\}\
let olhoX;\
let olhoY;\
\
function draw() \{\
  background("#FF5722");\
  fill("#03A9F4");\
  circle(200, 200, 300); // rosto\
  fill("white");\
  circle(150, 150, 60); // olho esquerdo\
  circle(250, 150, 60); // olho direito\
  line(150, 270, 250, 235); // boca\
  fill("#3F51B5");\
  triangle(200, 180, 170, 220, 220, 220); // nariz\
  line(123, 115, 178, 113); // sobrancelha esquerda\
  line(225, 116, 279, 106); // sobrancelha direita\
  // circle(150,150,10); // pupila esquerda\
  //circle(250,150,10); // pupila direita\
\
  olhoX = map(mouseX, 0, 400, 130, 170);\
  olhoY = map(mouseY, 0, 400, 130, 170);\
\
  circle(olhoX, olhoY, 10); // nova pupila esquerda\
  circle(olhoX + 100, olhoY, 10); //nova pupila direita\
  if (mouseIsPressed) \{\
    console.log(mouseX, mouseY);\
  \}\
\}\
}