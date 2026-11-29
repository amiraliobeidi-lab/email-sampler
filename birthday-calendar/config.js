// ============================================================
//  THIS IS THE ONLY FILE YOU NEED TO EDIT.
//  Change the words between the "quotes". Don't delete commas.
// ============================================================
window.CALENDAR = {
  herName: "LAUREN",            // shown on the title screen
  fromName: "AMIRALI",          // shown at the very end  <-- change if you want a nickname

  unlockMode: "all",            // "all" = every day is open right away
                                // "daily" = one day unlocks per day starting at startDate
  startDate: "2026-12-09",      // only used when unlockMode is "daily"

  shellColor: "#8a4fd6",        // Rapunzel purple. Try "#00a99d" teal, "#e0457b" pink, "#f2c200" yellow

  // Little pixel pictures tiled in the page background (pick up to 4).
  // Choose from: heart cake star note book camera coffee paw flower gift moon ring
  //              pigeon texas tower lily daisy pumpkin egg tree lemon skull
  //              cami tights lotion thighhigh socks skort bracelet advent
  backgroundSprites: ["pigeon", "lily", "pumpkin", "daisy"],

  titleLine1: "HAPPY 21ST",
  titleLine2: "LAUREN!",
  introText: "9 DAYS OF GIFTS, JUST FOR YOU",
  endText: "I LOVE YOU. HAPPY BIRTHDAY!",

  pixelatePhotos: true,         // true = photos look 8-bit (tap a photo to see the real one)

  // sprite  = the pixel icon for that day
  // title   = the gift's name (shown big)
  // blurb   = one short sentence about it
  // video   = your video file in the "videos" folder  ("" if none yet)
  // photo   = photo in the "photos" folder
  // The comment on each line is the theme I drew the icon for - match your gift to it, or change the sprite.
  // Day order: 1 pigeon plush, 2 Pacsun tops, 3 skort, 4 tights, 5 thigh highs, 6 lotion, 7 socks, 8 advent calendar, 9 bracelet
  days: [
    { sprite: "pigeon", title: "PIGEON PLUSH", blurb: "A pigeon for my favorite pigeon girl.", video: "videos/day1.mp4", photo: "photos/day1.jpg", caption: "" },
    { sprite: "cami", title: "THREE NEW TOPS", blurb: "Maroon cami, navy lace tank, black tee.", video: "videos/day2.mp4", photo: "photos/day2.jpg", caption: "" },
    { sprite: "skort", title: "Y2K MINI SKORT", blurb: "Black, cute, and so you.", video: "videos/day3.mp4", photo: "photos/day3.jpg", caption: "" },
    { sprite: "tights", title: "WINE RED TIGHTS", blurb: "Soft, cozy, and your color.", video: "videos/day4.mp4", photo: "photos/day4.jpg", caption: "" },
    { sprite: "thighhigh", title: "LACE THIGH HIGHS", blurb: "Something a little fancy.", video: "videos/day5.mp4", photo: "photos/day5.jpg", caption: "" },
    { sprite: "lotion", title: "VANILLA LOTION", blurb: "So you smell as sweet as you are.", video: "videos/day6.mp4", photo: "photos/day6.jpg", caption: "" },
    { sprite: "socks", title: "MATCHING SOCKS", blurb: "Wifey and hubby. Eventually. ;)", video: "videos/day7.mp4", photo: "photos/day7.jpg", caption: "" },
    { sprite: "advent", title: "ADVENT CALENDAR", blurb: "24 little surprises, just for you.", video: "videos/day8.mp4", photo: "photos/day8.jpg", caption: "" },
    { sprite: "bracelet", title: "MORSE BRACELET", blurb: "It secretly spells I LOVE YOU.", video: "videos/day9.mp4", photo: "photos/day9.jpg", caption: "" }
  ]
};
