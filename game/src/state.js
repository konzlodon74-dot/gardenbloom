// Gardenbloom game state: beds, inventories, coins, tool selection, day counter.
import { CROPS, COLS, ROWS } from './config.js';

export function emptyBed() { return { crop: null, age: 0, watered: false }; }

export function newGame() {
  return {
    beds: Array.from({ length: COLS * ROWS }, emptyBed),
    seeds: { carrot: 6, tomato: 4, strawberry: 3, pumpkin: 2 },
    harvest: { carrot: 0, tomato: 0, strawberry: 0, pumpkin: 0 },
    coins: 60, dayCount: 0, tool: 'seed', selected: 'carrot',
    message: 'Pick a seed, click an empty bed to plant. Press W for the watering can.',
    hover: -1, splash: null,
  };
}

// Screenshot showcase states (?shot=1..4): rich gardens built by the game's own rules.
export function shotState(n) {
  const g = newGame();
  const plant = (i, crop, age, watered) => { g.beds[i] = { crop, age, watered }; };
  if (n === 1) {
    g.dayCount = 2; g.tool = 'water'; g.selected = 'tomato'; g.coins = 84;
    g.seeds = { carrot: 4, tomato: 3, strawberry: 2, pumpkin: 2 };
    g.harvest = { carrot: 5, tomato: 2, strawberry: 0, pumpkin: 0 };
    plant(0,'carrot',2,true); plant(1,'carrot',1,true); plant(2,'tomato',2,true);
    plant(3,'strawberry',1,false); plant(4,'pumpkin',0,true); plant(6,'carrot',0,true);
    plant(7,'tomato',3,true); plant(8,'strawberry',3,true); plant(9,'pumpkin',2,false);
    plant(12,'tomato',1,true); plant(13,'carrot',2,true); plant(14,'strawberry',0,true);
    plant(18,'pumpkin',4,true); plant(19,'tomato',0,false);
    g.message = 'Spring loves carrots: harvest pays +50%. Watered beds grow tonight.';
  } else if (n === 2) {
    g.dayCount = 11; g.tool = 'seed'; g.selected = 'tomato'; g.coins = 142;
    g.seeds = { carrot: 2, tomato: 5, strawberry: 1, pumpkin: 3 };
    g.harvest = { carrot: 8, tomato: 6, strawberry: 2, pumpkin: 1 };
    plant(0,'tomato',3,true); plant(1,'tomato',3,true); plant(2,'carrot',2,true);
    plant(3,'strawberry',4,true); plant(4,'pumpkin',3,true); plant(5,'tomato',1,false);
    plant(6,'tomato',2,true); plant(7,'carrot',1,true); plant(8,'pumpkin',5,true);
    plant(9,'strawberry',2,true); plant(10,'tomato',0,true); plant(12,'pumpkin',1,false);
    plant(13,'tomato',3,true); plant(15,'carrot',0,true); plant(17,'strawberry',3,true);
    plant(20,'tomato',2,true); plant(21,'pumpkin',4,true);
    g.message = 'Summer bonus on tomatoes! Click a ripe crop to harvest it.';
  } else if (n === 3) {
    g.dayCount = 15; g.tool = 'water'; g.selected = 'pumpkin'; g.coins = 210;
    g.seeds = { carrot: 3, tomato: 2, strawberry: 2, pumpkin: 4 };
    g.harvest = { carrot: 10, tomato: 9, strawberry: 4, pumpkin: 3 };
    plant(0,'pumpkin',5,true); plant(1,'pumpkin',5,true); plant(2,'pumpkin',4,true);
    plant(3,'carrot',2,true); plant(4,'tomato',3,true); plant(5,'pumpkin',2,false);
    plant(6,'pumpkin',3,true); plant(7,'strawberry',4,true); plant(8,'pumpkin',1,true);
    plant(9,'carrot',1,false); plant(10,'pumpkin',5,true); plant(12,'tomato',2,true);
    plant(14,'pumpkin',0,true); plant(16,'strawberry',2,true); plant(19,'pumpkin',4,true);
    plant(22,'carrot',0,true);
    g.message = 'Autumn: pumpkins pay +50%. Big harvests, bigger coins.';
  } else {
    g.dayCount = 26; g.tool = 'seed'; g.selected = 'strawberry'; g.coins = 268;
    g.seeds = { carrot: 5, tomato: 3, strawberry: 6, pumpkin: 2 };
    g.harvest = { carrot: 12, tomato: 11, strawberry: 7, pumpkin: 5 };
    for (let i = 0; i < 24; i++) {
      const c = CROPS[i % 4];
      plant(i, c.id, Math.min(c.days, (i * 7) % (c.days + 1)), i % 3 !== 0);
    }
    g.message = 'Winter strawberries under glass pay +50%. Every bed is busy!';
  }
  return g;
}
