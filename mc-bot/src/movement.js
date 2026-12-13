// Случайное движение: бот ходит, прыгает, крутит головой и машет рукой,
// чтобы не выглядеть застывшим и не быть кикнутым за AFK.
module.exports = function setupMovement(bot, config) {
  const intervalMs = (config.moveInterval || 15) * 1000;
  let busy = false;

  function stopMoving() {
    bot.clearControlStates();
    busy = false;
  }

  function wander() {
    if (busy) return;
    busy = true;

    const directions = ['forward', 'back', 'left', 'right'];
    const dir = directions[Math.floor(Math.random() * directions.length)];
    bot.setControlState(dir, true);

    if (Math.random() < 0.5 && bot.entity && bot.entity.onGround) {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 350);
    }

    const duration = 1500 + Math.random() * 2500;
    setTimeout(stopMoving, duration);
  }

  function idleActions() {
    if (!bot.entity) return;
    if (bot.entity.onGround && Math.random() < 0.4) {
      bot.look(Math.random() * Math.PI * 2, (Math.random() - 0.5) * 0.5);
    }
    if (Math.random() < 0.3) {
      bot.swingArm('right');
    }
  }

  bot.on('spawn', () => {
    setInterval(wander, intervalMs);
    setInterval(idleActions, intervalMs / 2);
  });
};
