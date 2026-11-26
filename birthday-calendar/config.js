// ============================================================
//  THIS IS THE ONLY FILE YOU NEED TO EDIT.
//  Change the words between the "quotes". Don't delete commas.
// ============================================================
window.CALENDAR = {
  herName: "HER NAME",          // shown on the title screen
  fromName: "YOUR NAME",        // shown at the end
  startDate: "2026-12-09",      // Day 1 opens on this date (her birthday!), YYYY-MM-DD
                                // Day 2 opens the next day, and so on for 12 days.

  shellColor: "#7b4fd0",        // color of the Game Boy (try "#00a99d" teal, "#e0457b" pink, "#f2c200" yellow)

  // Little pixel pictures tiled in the page background.
  // Choose from: heart cake star note book camera coffee paw flower gift moon ring
  backgroundSprites: ["heart", "star", "flower", "cake"],

  titleLine1: "HAPPY 21ST",
  titleLine2: "BIRTHDAY!",
  introText: "12 DAYS OF GIFTS, JUST FOR YOU",
  endText: "I LOVE YOU. HAPPY BIRTHDAY!",

  pixelatePhotos: true,         // true = photos look 8-bit (tap a photo to see the real one)

  // sprite = the pixel icon for that day (same list as above)
  // video  = your video file inside the "videos" folder   (leave "" if none yet)
  // photo  = a photo inside the "photos" folder           (leave "" if none yet)
  days: [
    { sprite: "heart",  title: "GIFT NAME #1",  blurb: "Short note about this gift.", video: "videos/day1.mp4",  photo: "photos/day1.jpg",  caption: "Where/when this photo is from" },
    { sprite: "cake",   title: "GIFT NAME #2",  blurb: "Short note about this gift.", video: "videos/day2.mp4",  photo: "photos/day2.jpg",  caption: "" },
    { sprite: "star",   title: "GIFT NAME #3",  blurb: "Short note about this gift.", video: "videos/day3.mp4",  photo: "photos/day3.jpg",  caption: "" },
    { sprite: "note",   title: "GIFT NAME #4",  blurb: "Short note about this gift.", video: "videos/day4.mp4",  photo: "photos/day4.jpg",  caption: "" },
    { sprite: "book",   title: "GIFT NAME #5",  blurb: "Short note about this gift.", video: "videos/day5.mp4",  photo: "photos/day5.jpg",  caption: "" },
    { sprite: "camera", title: "GIFT NAME #6",  blurb: "Short note about this gift.", video: "videos/day6.mp4",  photo: "photos/day6.jpg",  caption: "" },
    { sprite: "coffee", title: "GIFT NAME #7",  blurb: "Short note about this gift.", video: "videos/day7.mp4",  photo: "photos/day7.jpg",  caption: "" },
    { sprite: "paw",    title: "GIFT NAME #8",  blurb: "Short note about this gift.", video: "videos/day8.mp4",  photo: "photos/day8.jpg",  caption: "" },
    { sprite: "flower", title: "GIFT NAME #9",  blurb: "Short note about this gift.", video: "videos/day9.mp4",  photo: "photos/day9.jpg",  caption: "" },
    { sprite: "gift",   title: "GIFT NAME #10", blurb: "Short note about this gift.", video: "videos/day10.mp4", photo: "photos/day10.jpg", caption: "" },
    { sprite: "moon",   title: "GIFT NAME #11", blurb: "Short note about this gift.", video: "videos/day11.mp4", photo: "photos/day11.jpg", caption: "" },
    { sprite: "ring",   title: "GIFT NAME #12", blurb: "Short note about this gift.", video: "videos/day12.mp4", photo: "photos/day12.jpg", caption: "" }
  ]
};
