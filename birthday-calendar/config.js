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
  backgroundSprites: ["pigeon", "lily", "pumpkin", "daisy"],

  titleLine1: "HAPPY 21ST",
  titleLine2: "LAUREN!",
  introText: "12 DAYS OF GIFTS, JUST FOR YOU",
  endText: "I LOVE YOU. HAPPY BIRTHDAY!",

  pixelatePhotos: true,         // true = photos look 8-bit (tap a photo to see the real one)

  // sprite  = the pixel icon for that day
  // title   = the gift's name (shown big)
  // blurb   = one short sentence about it
  // video   = your video file in the "videos" folder  ("" if none yet)
  // photo   = photo in the "photos" folder
  // The comment on each line is the theme I drew the icon for - match your gift to it, or change the sprite.
  days: [
    { sprite: "pigeon",  title: "GIFT NAME #1",  blurb: "Short note about this gift.", video: "videos/day1.mp4",  photo: "photos/day1.jpg",  caption: "" },                    // pigeons
    { sprite: "texas",   title: "GIFT NAME #2",  blurb: "Short note about this gift.", video: "videos/day2.mp4",  photo: "photos/day2.jpg",  caption: "" },                    // Harlingen, Texas
    { sprite: "tower",   title: "GIFT NAME #3",  blurb: "Short note about this gift.", video: "videos/day3.mp4",  photo: "photos/day3.jpg",  caption: "" },                    // Rapunzel
    { sprite: "lily",    title: "GIFT NAME #4",  blurb: "Short note about this gift.", video: "videos/day4.mp4",  photo: "photos/day4.jpg",  caption: "" },                    // lilies
    { sprite: "daisy",   title: "GIFT NAME #5",  blurb: "Short note about this gift.", video: "videos/day5.mp4",  photo: "photos/day5.jpg",  caption: "" },                    // white daisies
    { sprite: "pumpkin", title: "GIFT NAME #6",  blurb: "Short note about this gift.", video: "videos/day6.mp4",  photo: "photos/day6.jpg",  caption: "SWEETBERRY FARM" },     // Halloween (#1 holiday)
    { sprite: "egg",     title: "GIFT NAME #7",  blurb: "Short note about this gift.", video: "videos/day7.mp4",  photo: "photos/day7.jpg",  caption: "" },                    // Easter (#2 holiday)
    { sprite: "tree",    title: "GIFT NAME #8",  blurb: "Short note about this gift.", video: "videos/day8.mp4",  photo: "photos/day8.jpg",  caption: "" },                    // Christmas (#3 holiday)
    { sprite: "lemon",   title: "GIFT NAME #9",  blurb: "Short note about this gift.", video: "videos/day9.mp4",  photo: "photos/day9.jpg",  caption: "" },                    // lemon tree (birthday flower)
    { sprite: "skull",   title: "GIFT NAME #10", blurb: "Short note about this gift.", video: "videos/day10.mp4", photo: "photos/day10.jpg", caption: "" },                    // Dead by Daylight
    { sprite: "cake",    title: "GIFT NAME #11", blurb: "Short note about this gift.", video: "videos/day11.mp4", photo: "photos/day11.jpg", caption: "" },                    // 21st birthday
    { sprite: "heart",   title: "GIFT NAME #12", blurb: "Short note about this gift.", video: "videos/day12.mp4", photo: "photos/day12.jpg", caption: "" }                     // finale
  ]
};
