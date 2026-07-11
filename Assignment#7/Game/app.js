alert("🏚️ Welcome to the Haunted House!");

let lives = 3;
let inventory = [];

let choice = prompt(
    "Choose a Door:\n1. Door 1\n2. Door 2\n3. Door 3"
);

if (choice == "2") {
    alert("🔑 You found a Key!");
    inventory.push("Key");
} else {
    alert("👻 Ghost attacked!");
    --lives;
    alert("Lives Left: " + lives);
}

let room2 = prompt(
    "You entered another room.\nChoose:\n1. Left Room\n2. Right Room"
);


if (room2 == "1") {
    alert("🔥 You found a Torch!");
    inventory.push("Torch");
} else {
    alert("👻 Another Ghost attacked!");
    lives--;
    alert("Lives Left: " + lives);
}

let items = "";

for (let i = 0; i < inventory.length; i++) {
    items += inventory[i] + "\n";
}

alert("Inventory:\n" + items);

if (
    inventory.includes("Key") &&
    inventory.includes("Torch")
) {
    alert("🚪 You escaped the Haunted House!");
} else {
    alert("❌ You don't have both Key and Torch.");
    alert("Game Over!");
}

if (lives <= 0) {
    alert("💀 You lost all your lives!");
}

if (inventory.length > 0) {
    inventory.pop();
    console.log("Inventory after pop:", inventory);
}