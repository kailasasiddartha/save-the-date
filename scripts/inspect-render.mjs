const s = await Bun.file("HappyInvitee_files/render.html").text();
const patterns = [
  /Keshav/gi,
  /Radhika/gi,
  /2028/g,
  /Agarwal|Goyal|Sudha|Gopal|Meena|Anand/gi,
  /wedding of/gi,
  /Wednesday/gi,
  /March/gi,
  /2026|2027/g,
];

for (const re of patterns) {
  const hits = [];
  let m;
  while ((m = re.exec(s)) !== null) {
    const start = Math.max(0, m.index - 45);
    const end = Math.min(s.length, m.index + m[0].length + 55);
    hits.push(s.slice(start, end).replace(/\s+/g, " "));
  }
  console.log(`\n=== ${re} (${hits.length}) ===`);
  for (const h of [...new Set(hits)].slice(0, 15)) {
    console.log("  ", h);
  }
}
