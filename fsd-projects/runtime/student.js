function moveScenery() {
  for (const sceneryType of Object.values(scenery)) {
    for (const instance of sceneryType.instances) {
      instance.x += instance.speedX || -currentLevel.speed;

      if (instance.x + instance.width < 0) {
        instance.x += sceneryType.loopWidth || canvas.width;
      }
    }
  }
}

function generateLevel() {
  gameObjects = [];
  for (const object of currentLevel.gameObjects) {
    create(object);
  }
}

function create(obj) {
  const makers = {
    obstacle: makeObstacle,
    enemy: makeEnemy,
    powerup: makePowerup,
    platform: makePlatform,
    goal: makeGoal,
  };

  if (makers[obj.type]) {
    makers[obj.type]({ ...obj });
  }
}

function filterObjects(type) {
  return gameObjects.filter((gameObject) => gameObject.type === type);
}

function moveGameObjects(objectList) {
  for (const gameObject of objectList) {
    gameObject.x -= currentLevel.speed;
    gameObject.x += gameObject.speedX;

    if (gameObject.type === "obstacle" && gameObject.x + gameObject.width < 0) {
      const furthestObstacle = Math.max(
        ...gameObjects
          .filter((object) => object.type === "obstacle" && !object.toRemove)
          .map((object) => object.x + object.width),
        canvas.width,
      );

      gameObject.toRemove = true;
      create({
        type: "obstacle",
        kind: "spikes",
        x: furthestObstacle + 500,
        y: groundY,
      });
    }

    if (gameObject.speedY) {
      gameObject.y += gameObject.speedY;
      gameObject.speedY += 0.1;

      if (gameObject.y < gameObject.minY || gameObject.y > gameObject.maxY) {
        gameObject.speedY *= -1;
      }
    }
  }
}

function handleProjectileCollisions() {
  // TODO 8: Handle collisions between projectiles and enemies
}

function handleHallebotGenericCollisions() {
  for (let i = 0; i < gameObjects.length; i++) {
    if (isGenericCollision(gameObjects[i])) {
      handleHallebotGenericCollision(i);
    }
  }
}

function triggerLevelTransition() {
  currentLevelIndex = (currentLevelIndex + 1) % LEVELS.length;
  currentLevel = LEVELS[currentLevelIndex];
  generateLevel();
}
