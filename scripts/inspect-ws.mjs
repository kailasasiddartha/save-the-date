const s = await Bun.file("HappyInvitee_files/render.html").text();
const wsIdx = s.indexOf("window.WS=");
console.log("WS snippet:\n", s.slice(wsIdx, wsIdx + 2400));
