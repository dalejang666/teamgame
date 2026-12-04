// 적 담당
let enemyX;
let enemyY = 0;

function setupEnemy() {
  enemyX = random(width);
}

function updateEnemy() {
  enemyY += 3;
  if (enemyY > height) {
    enemyY = 0;
    enemyX = random(width);
  }
}

function drawEnemy() {
  fill(0, 80, 250);
  square(enemyX, enemyY, 30);
}
