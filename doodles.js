// Little drawings shown until the real photos are added, one per month.
const doodles = [
  // snowflake
  ["#c9dff0", `<path d="M50 14v72M19 32l62 36M81 32 19 68M41 20l9 9 9-9M41 80l9-9 9 9M20 45l12-4-3-12M80 55l-12 4 3 12M80 45l-12-4 3-12M20 55l12 4-3 12"/>`],
  // heart
  ["#f6c9cf", `<path fill="#d9485a" d="M50 82C20 60 13 46 17 33c5-14 24-15 33 3 8-18 28-17 33-3 4 14-4 27-33 49z"/>`],
  // tulip
  ["#d8e8c0", `<path d="M50 50c1 14-1 26 0 38M50 82c-14-2-21-10-23-22 13 1 21 9 23 22M50 76c10-1 18-7 21-17-11 0-19 6-21 17"/><path fill="#e8788a" d="M33 20c6 3 9 7 10 10 1-7 4-12 7-15 4 4 6 9 7 15 2-4 6-8 10-10 3 18-3 31-17 31S30 38 33 20z"/>`],
  // umbrella
  ["#c5dcdc", `<path fill="#f0b73c" d="M14 52c2-22 18-34 36-34s34 13 36 34c-6-6-13-6-18 0-5-6-13-6-18 0-6-6-13-6-18 0-6-6-12-6-18 0z"/><path d="M50 18v-6M50 52v26c0 11-15 11-15 1M22 66l-3 8M72 66l-3 8M82 74l-3 8"/>`],
  // daisy
  ["#bfe0c4", `<g fill="#fff"><ellipse cx="50" cy="27" rx="9" ry="15"/><ellipse cx="50" cy="73" rx="9" ry="15"/><ellipse cx="27" cy="50" rx="15" ry="9"/><ellipse cx="73" cy="50" rx="15" ry="9"/><ellipse cx="34" cy="34" rx="9" ry="14" transform="rotate(-45 34 34)"/><ellipse cx="66" cy="34" rx="9" ry="14" transform="rotate(45 66 34)"/><ellipse cx="34" cy="66" rx="9" ry="14" transform="rotate(45 34 66)"/><ellipse cx="66" cy="66" rx="9" ry="14" transform="rotate(-45 66 66)"/></g><circle fill="#f0b73c" cx="50" cy="50" r="11"/>`],
  // sun
  ["#bfe1f2", `<circle fill="#f7c440" cx="50" cy="50" r="19"/><path d="M50 22V11M50 89V78M22 50H11M89 50H78M30 30l-8-8M78 78l-8-8M70 30l8-8M22 78l8-8M43 47v2M57 47v2M42 56c4 6 12 6 16 0"/>`],
  // ice cream
  ["#fbdcc4", `<path fill="#e0a45c" d="M33 48l18 41 17-41z"/><path fill="#f08fa4" d="M29 48c-3-19 8-31 21-31s25 12 21 31c-4 5-8 4-11 0-3 6-8 6-11 0-3 5-7 5-10 0-3 4-7 4-10 0z"/><path d="M41 53l16 18M60 53L45 72M42 30l3 3M56 27l-2 4M58 38l4 1"/>`],
  // watermelon
  ["#cfe9d2", `<path fill="#4f9d5d" d="M12 38c2 26 18 41 38 41s37-15 38-41z"/><path fill="#ea5f63" d="M21 38c2 19 13 31 29 31s28-12 29-31z"/><path d="M36 47l1 4M50 46v4M64 47l-1 4M43 58l1 3M57 58l-1 3"/>`],
  // leaf
  ["#f5dfb0", `<path fill="#e08a35" d="M22 76c-6-32 14-56 58-56 2 42-22 66-58 56z"/><path d="M12 88c14-18 30-34 52-52M36 62l-2-20M36 62l22 0M50 48l-1-16M50 48l17 0"/>`],
  // pumpkin
  ["#ecd3e0", `<path fill="#ec8436" d="M50 34c-20-9-38 4-38 24s18 32 38 23c20 9 38-3 38-23S70 25 50 34z"/><path d="M50 34c-11 12-11 36 0 47 11-11 11-35 0-47M31 32c-9 15-8 36 2 50M69 32c9 15 8 36-2 50M50 34c0-8 2-13 8-17"/>`],
  // mug
  ["#d3d6ea", `<path fill="#c94f4f" d="M22 42h46l-4 40c-10 4-28 4-38 0z"/><path d="M67 50c18-4 18 22-2 22M34 32c-5-7 5-9 0-17M46 32c-5-7 5-9 0-17M58 32c-5-7 5-9 0-17"/>`],
  // fir tree
  ["#c8dcea", `<path fill="#3f8a5c" d="M50 18L33 40h8L26 59h9L18 79h64L65 59h9L59 40h8z"/><path d="M45 79v11h10V79"/><path fill="#f7c440" d="M50 7l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z"/><g fill="#ea5f63"><circle cx="46" cy="49" r="3"/><circle cx="59" cy="61" r="3"/><circle cx="38" cy="70" r="3"/></g>`],
];
