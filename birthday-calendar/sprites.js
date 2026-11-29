// Tiny 10x10 pixel-art sprites. "." = transparent. Letters = colors in PALETTE.
window.PALETTE = {
  r:"#e02e3c", p:"#ff8fb8", y:"#ffd23f", o:"#ff8c1a", g:"#3fae4b", d:"#1e6b34",
  b:"#3b6fe0", w:"#ffffff", k:"#1c1c2e", n:"#8a5a2b", c:"#6fe3ff", v:"#8a4fd6", e:"#b0b0c0", a:"#6e6e82", m:"#8a1f3d"
};
window.SPRITES = {
  heart:["..........",".rrr..rrr.","rrwrrrrrrr","rrrrrrrrrr","rrrrrrrrrr",".rrrrrrrr.","..rrrrrr..","...rrrr...","....rr....",".........."],
  cake:["...y..y...","...w..w...","..wwwwww..",".pppppppp.",".pwpwpwpwp","nnnnnnnnnn","nnnnnnnnnn","nnnnnnnnnn","kkkkkkkkkk",".........."],
  star:["....yy....","....yy....","yyyyyyyyyy",".yyyyyyyy.","..yyyyyy..","..yyyyyy..",".yyy..yyy.",".yy....yy.","yy......yy",".........."],
  note:["...vvvvvvv","...vvvvvvv","...v.....v","...v.....v","...v.....v",".vvv...vvv","vvvvv.vvvv","vvvvv.vvvv",".vvv...vvv",".........."],
  book:["bbbbbbbbb.","bwwwwwwwb.","bwkkkkkwb.","bwwwwwwwb.","bwkkkkwwb.","bwwwwwwwb.","bwkkkkkwb.","bwwwwwwwb.","bbbbbbbbb.",".........."],
  camera:["..........","...kkkk...","kkkkkkkkkk","keeeeeeeek","keekkkkeek","keekwwkeek","keekkkkeek","keeeeeeeek","kkkkkkkkkk",".........."],
  coffee:["...e..e...","....e..e..","..........",".wwwwwww..",".nnnnnnnww",".nnnnnnn.w",".nnnnnnnww","..nnnnn...",".wwwwwww..",".........."],
  paw:["..p....p..",".ppp..ppp.",".ppp..ppp.","..p....p..","....pp....","..pppppp..",".pppppppp.",".pppppppp.","..pp..pp..",".........."],
  flower:["...pppp...",".pppppppp.",".ppppyypp.",".ppppyypp.",".pppppppp.","...pppp...","....gg....","..g.gg.g..","...gggg...","....gg...."],
  gift:["..rr..rr..","...rrrr...","bbbbrrbbbb","bbbbrrbbbb","rrrrrrrrrr","bbbbrrbbbb","bbbbrrbbbb","bbbbrrbbbb","bbbbrrbbbb",".........."],
  moon:["...yyyy...","..yyy.....",".yyy......",".yyy......",".yyy......",".yyy......",".yyyy.....","..yyyyyy..","...yyyy...",".........."],
  ring:["....cc....","...cwwc...","....cc....","..yyyyyy..",".yy....yy.","yy......yy","y........y","yy......yy",".yy....yy.","..yyyyyy.."],
  pigeon:["...eee....","..eeoee...","yeevveee..","..vggveeee","..eeeeeeee",".eeaaaaaee",".eeaaaaee.","..eeeeee..","...o..o...","..oo.oo..."],
  texas:["..ooo.....","..ooo.....","..oooooo..","..ooooooo.","oooooooooo",".ooooowooo","..ooooooo.","...oooooo.","....ooooo.",".....ooo.."],
  tower:["....vv....","...vvvv...","..vvvvvv..","..eeeeeey.","..eecceey.","..eeeeeyy.","..eeeeey..","..eeeeeyy.","..eeeeey..","..eeeeeyy."],
  lily:["....pp....",".p..ww..p.","..pwwwwp..","ppwwoowwpp",".pwwoowwp.","..pwwwwp..",".p..ww..p.","....gg....","....gg....","...ggg...."],
  daisy:["....ww....",".w..ww..w.","..wwwwww..","wwwwyywwww","wwwyyyywww","wwwyyyywww","wwwwyywwww","..wwwwww..","....gg....","....gg...."],
  pumpkin:[".....nn...","..oooonoo.",".oooooooo.","oookoookoo","oooooooooo","ookkkkkkoo",".ooookooo.","..oooooo..","...oooo...",".........."],
  egg:["....pp....","...pppp...","..pppppp..","..pyyyyp..",".pppppppp.",".pbpbpbpb.",".pppppppp.","..pyyyyp..","...pppp...",".........."],
  tree:["....yy....","...dddd...","..dddrdd..","...dddd...","..dddddd..",".ddbddrdd.","..dddddd..",".dddddddd.","....nn....","....nn...."],
  lemon:["...dddd...","..dddydd..",".dyddddyd.",".dddydddd.",".ddddddyd.","..ddyddd..","....nn....","....nn....","....nn....","...nnnn..."],
  skull:["..wwwwww..",".wwwwwwww.","wwwwwwwwww","wkkwwwwkkw","wkrwwwwrkw","wwwwkkwwww",".wwwwwwww.","..wkwkwk..","..wwwwww..",".........."],
  cami:["..........",".m......m.",".m......m.",".mm....mm.",".mmmmmmmm.",".mmmmmmmm.",".mmmmmmmm.",".mmmmmmmm.",".mmmmmmmm.","..mmmmmm.."],
  tights:["..mmmmmm..","..mmmmmm..","..mmmmmm..","..mmmmmm..","..mmm.mm..","..mmm.mm..","..mmm.mm..","..mmm.mm..",".mmmm.mmm.",".mmmm.mmm."],
  lotion:["...nnnn...","...nnnn...","..yyyyyy..",".yyyyyyyy.",".yywwwwyy.",".yywkkwyy.",".yywwwwyy.",".yyyyyyyy.",".yyyyyyyy.","..yyyyyy.."],
  thighhigh:["...kwkwk..","...kkkkk..","...kkkkk..","...kkkkk..","...kkkkk..","...kkkkk..","...kkkkk..","...kkkkk..","...kkkkkk.","..kkkkkkk."],
  socks:[".www..kkk.",".kkk..www.",".www..kkk.",".www..kkk.",".www..kkk.",".www..kkk.","wwwww.kkkk","wwwww.kkkk","wwwww.kkkk",".........."],
  skort:["..........","..eeeeee..","..kkkkkk..",".kkkkkkkk.",".kkkkkkkk.","kkkkkkkkkk","kkkkkkkkkk","kkkkkkkkkk","..........",".........."],
  bracelet:["..........","..yynwwy..",".n......n.","n........n","n........n","n........n","n........n",".n......n.","..wnyynw..",".........."],
  advent:["rrrrrrrrrr","rwwrwwrwwr","rwwrwwrwwr","rrrrrrrrrr","rwwryyrwwr","rwwryyrwwr","rrrrrrrrrr","rwwrwwrwwr","rwwrwwrwwr","rrrrrrrrrr"],
  lock:["...kkkk...","..k....k..","..k....k..","..k....k..",".eeeeeeee.",".eekkkkee.",".eekkkkee.",".eeeeeeee.",".eeeeeeee.",".........."],
  check:["..........","........gg",".......gg.","g.....gg..","gg...gg...",".gg.gg....","..ggg.....","...g......","..........",".........."]
};

// Draw a sprite onto a fresh <canvas>. CSS scales it up with crisp pixels.
window.spriteCanvas = function (name, className) {
  const rows = SPRITES[name] || SPRITES.star;
  const c = document.createElement("canvas");
  c.width = 10; c.height = 10;
  if (className) c.className = className;
  const x = c.getContext("2d");
  rows.forEach((row, y) => [...row].forEach((ch, i) => {
    if (ch !== "." && PALETTE[ch]) { x.fillStyle = PALETTE[ch]; x.fillRect(i, y, 1, 1); }
  }));
  return c;
};

// Repeating background tile built from sprites.
window.patternURL = function (names) {
  const list = (names && names.length ? names : ["heart"]);
  const c = document.createElement("canvas");
  c.width = 24; c.height = 24;
  const x = c.getContext("2d");
  x.globalAlpha = 0.35;
  x.imageSmoothingEnabled = false;
  x.drawImage(spriteCanvas(list[0]), 1, 1);
  x.drawImage(spriteCanvas(list[1 % list.length]), 13, 13);
  x.drawImage(spriteCanvas(list[2 % list.length]), 13, 1);
  x.drawImage(spriteCanvas(list[3 % list.length]), 1, 13);
  return c.toDataURL();
};
