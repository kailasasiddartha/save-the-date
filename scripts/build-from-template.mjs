let html = await Bun.file("HappyInvitee_files/render.html").text();

// Remove Cloudflare beacon script tag
html = html.replace(/<script[^>]*vce701823e78c4301a35b7e07294d87301792088814092[^>]*><\/script>/gi, "");

// Title & meta
html = html.replace(
  /Keshav &amp; Radhika — a Vrindavan wedding/g,
  "Dheeraj Konda &amp; His Bride-to-Be — Engagement Save the Date"
);
html = html.replace(
  /Keshav and Radhika invite you to their wedding in Vrindavan\./g,
  "Dheeraj Konda and His Bride-to-Be invite you to save the date for their Engagement on Monday, 28 December 2026. Wedding in February 2027."
);

// Couple & parents in static HTML + JSON
const replacements = [
  ["With the flute's first note, you are invited to the wedding of", "With the heart's first vow, you are invited to the engagement of"],
  ["With the flute&#x27;s first note, you are invited to the wedding of", "With the heart&#x27;s first vow, you are invited to the engagement of"],
  ["joyfully invite you to the wedding of their children, on the banks of the Yamuna where every evening still ends with a flute.", "joyfully invite you to save the date for the engagement of their children — wedding celebrations to follow in February 2027."],
  ["Smt. Sudha &amp; Shri Gopal Agarwal", "Smt. &amp; Shri Konda Family"],
  ["Smt. Sudha & Shri Gopal Agarwal", "Smt. & Shri Konda Family"],
  ["Smt. Meera &amp; Shri Anand Goyal", "the Bride&#x27;s Family"],
  ["Smt. Meera & Shri Anand Goyal", "the Bride's Family"],
  ["son of Sudha &amp; Gopal Agarwal", "son of Smt. &amp; Shri Konda"],
  ["son of Sudha & Gopal Agarwal", "son of Smt. & Shri Konda"],
  ["daughter of Meera &amp; Anand Goyal", "Bride-to-Be • Details to follow"],
  ["daughter of Meera & Anand Goyal", "Bride-to-Be • Details to follow"],
  ["Keshav Agarwal", "Dheeraj Konda"],
  ["Radhika Goyal", "His Bride-to-Be"],
  ["Keshav", "Dheeraj Konda"],
  ["Radhika", "His Bride-to-Be"],

  // Dates & Venue
  ["2028-03-08T13:30:00.000Z", "2026-12-28T13:30:00.000Z"],
  ["Wednesday, 8 March 2028", "Monday, 28 December 2026"],
  ["Vrindavan · 8 March 2028", "Engagement: 28 December 2026 · Wedding: February 2027"],
  [">Wednesday<", ">Monday<"],
  [">8<", ">28<"],
  [">March<", ">December<"],
  [">2028<", ">2026<"],
  ['data-ws="wedding.city">Vrindavan<', 'data-ws="wedding.city">Venue to be announced<'],
  ['"wedding.city":"Vrindavan"', '"wedding.city":"Venue to be announced"'],
  ["Shri Radha Raman Bagh, Vrindavan", "Venue to be announced"],
  ["The Goyal haveli, Vrindavan", "Venue to be announced"],
  ["Kesi Ghat lawns, Vrindavan", "Venue to be announced"],
  ["The Yamuna Retreat, Mathura", "Venue to be announced"],

  // Story milestones (adapted to Engagement + Feb 2027 Wedding)
  ['"year":"2022"', '"year":"Dec 2026"'],
  ['<p class="year">2022</p>', '<p class="year">Dec 2026</p>'],
  ["A song at Holi", "The Engagement"],
  ["Phoolon wali Holi at Banke Bihari. She sang, he forgot the words. Neither has forgotten since.", "Monday, 28 December 2026 — Two families come together with elders' blessings to celebrate the engagement."],
  ['"year":"2024"', '"year":"Jan 2027"'],
  ['<p class="year">2024</p>', '<p class="year">Jan 2027</p>'],
  ["An evening on the ghat", "Pre-Wedding Celebrations"],
  ["An aarti, a leaf boat with a diya, and a question asked very quietly by the water.", "Music, marigold garlands, and joyful preparations as both families welcome the wedding month."],
  ['<p class="year">2028</p>', '<p class="year">Feb 2027</p>'],
  ['"year":"2028"', '"year":"Feb 2027"'],
  ["Now both families dance together — and we would love you in the circle.", "The grand wedding celebrations in February 2027 — we would love you in the circle."],

  // Event dates (Feb 2027 placeholders)
  ['"2028-03-07"', '"2027-02-14"'],
  ['"2028-03-08"', '"2027-02-15"'],
  ['"2028-03-09"', '"2027-02-16"'],
  ["TUE 7 MAR · 10 AM", "FEB 2027 · MORNING (TBA)"],
  ["TUE 7 MAR · 4 PM", "FEB 2027 · AFTERNOON (TBA)"],
  ["TUE 7 MAR · 8 PM", "FEB 2027 · EVENING (TBA)"],
  ["WED 8 MAR · 7 PM", "FEB 2027 · MUHURAT (TBA)"],
  ["TUE 9 MAR · 7:30 PM", "FEB 2027 · EVENING (TBA)"],
  ["THU 9 MAR · 7:30 PM", "FEB 2027 · EVENING (TBA)"],
  ["8 MARCH 2028", "28 DECEMBER 2026"],

  // Fix relative asset paths from HappyInvitee_files export into public/
  ["images/events/", "./"],
  ["images/rsvp/", "./"],
  ["images/", "./"],
];

for (const [from, to] of replacements) {
  html = html.split(from).join(to);
}

await Bun.write("index.html", html);
console.log("Wrote customized index.html from HappyInvitee_files/render.html:", html.length, "bytes");
