let power = 0;
let rolls = 0;
let inventory = {};

function updateDisplay() {
  document.getElementById("power").textContent = power;
  document.getElementById("rolls").textContent = rolls;

  let invHTML = "";
  for (let item in inventory) {
    invHTML += `${item} ×${inventory[item]}<br>`;
  }
  document.getElementById("inventory").innerHTML = invHTML;
}

function logMessage(msg) {
  const log = document.getElementById("log");
  log.innerHTML = msg + "<br>" + log.innerHTML;
}

function rollItem() {
  rolls++;
  let roll = Math.random();
  let rarity = roll < 0.6 ? "Common" : roll < 0.85 ? "Rare" : roll < 0.97 ? "Epic" : "Legendary";
  let item = itemPool[rarity];
  let key = `${item.name} (${rarity})`;
  inventory[key] = (inventory[key] || 0) + 1;

  if (item.bonus > power) {
    power = item.bonus;
    logMessage(`New highest item: ${key} → Power set to ${power}`);
  } else {
    logMessage(`Rolled: ${key} → No change to power`);
  }

  checkFusion(key, rarity);
  updateDisplay();
}

function checkFusion(key, rarity) {
  if (inventory[key] >= 3) {
    inventory[key] -= 3;
    let nextRarity = itemPool[rarity].next;
    if (!nextRarity) {
      logMessage(`Fusion failed: ${rarity} is the highest tier.`);
      return;
    }

    let fusedItem = itemPool[nextRarity];
    let fusedKey = `${fusedItem.name} (${nextRarity})`;
    inventory[fusedKey] = (inventory[fusedKey] || 0) + 1;

    if (fusedItem.bonus > power) {
      power = fusedItem.bonus;
      logMessage(`Fusion success! Created ${fusedKey} → Power set to ${power}`);
    } else {
      logMessage(`Fusion success! Created ${fusedKey} → No change to power`);
    }

    checkFusion(fusedKey, nextRarity); // Chain fusion
  }
}

function saveGame() {
  localStorage.setItem("autoRNGSave", JSON.stringify({ power, rolls, inventory }));
  logMessage("Game saved!");
}

function loadGame() {
  let saved = localStorage.getItem("autoRNGSave");
  if (saved) {
    let data = JSON.parse(saved);
    power = data.power;
    rolls = data.rolls;
    inventory = data.inventory;
    updateDisplay();
    logMessage("Game loaded!");
  } else {
    logMessage("No saved game found.");
  }
}

// Initialize everything
populateBannerSelect();
switchBanner();
setInterval(rollItem, 1000);
setInterval(updateBannerTimer, 1000);
updateDisplay();
