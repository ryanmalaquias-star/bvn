function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);
}

function setup() {
  createCanvas(800, 400);
}

function draw() {
  background(220);
  noStroke();

  // --- LADO DO CAMPO (ESQUERDA) ---
  fill(135, 206, 235); // Céu azul claro
  rect(0, 0, 400, 400);
  
  fill(34, 139, 34); // Gramado verde
  rect(0, 250, 400, 150);
  
  // Sol do campo
  fill(255, 223, 0);
  circle(60, 60, 50);
  
  // Celeiro simplificado
  fill(165, 42, 42);
  rect(150, 180, 120, 80); 
  fill(255);
  rect(190, 210, 40, 50); // Porta do celeiro
  triangle(150, 180, 270, 180, 210, 130); // Telhado
  
  // Plantação (pequenos pontos verdes escuros)
  fill(0, 100, 0);
  for (let x = 20; x < 380; x += 30) {
    for (let y = 280; y < 380; y += 30) {
      ellipse(x, y, 10, 15);
    }
  }

  // --- LADO DA CIDADE (DIREITA) ---
  fill(100, 149, 237); // Céu da cidade (um tom diferente)
  rect(400, 0, 400, 400);
  
  fill(80); // Asfalto cinza
  rect(400, 300, 400, 100);
  
  // Prédios
  fill(60);
  rect(450, 100, 60, 200); // Prédio 1
  fill(90);
  rect(530, 50, 70, 250);  // Prédio 2
  fill(70);
  rect(620, 150, 50, 150); // Prédio 3
  
  // Janelas dos prédios
  fill(255, 255, 150); // Luzes acesas
  for (let j = 60; j < 280; j += 30) {
    rect(545, j, 15, 15);
    rect(575, j, 15, 15);
  }

  // Divisória Central
  stroke(255);
  strokeWeight(4);
  line(400, 0, 400, 400);
  
  // Legendas
  fill(255);
  noStroke();
  textAlign(CENTER);
  textSize(24);
  text("CAMPO", 200, 50);
  text("CIDADE", 600, 50);
  
  textSize(14);
  text("Onde nasce o alimento", 200, 80);
  text("Onde a tecnologia pulsa", 600, 80);
}