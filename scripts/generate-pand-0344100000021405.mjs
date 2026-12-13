// Jaarbeurshallen in Utrecht. Alle maten in meter, Z vanaf het lokale maaiveld.
// Geen externe invoer. De RD-ringen staan onderaan, de meetprofielen bij de hallen.
import {
  CrossSection, box, circle, downFaces, hull, prism, rect, ring3, scale, union, writeLandmark,
} from "./efteling-kit.mjs";

const slug = "pand-0344100000021405";
const origin = [135540.8, 455170.91];
const theta = -40.30 * Math.PI / 180; // lange gevels en de lijn van de zes dakventilatoren
const xAxis = [Math.cos(theta), Math.sin(theta)];
const ground = 2.05;
const above = nap => nap - ground;
const series = (count, start, step) => Array.from({ length: count }, (_, i) => start + i * step);
const local = ([east, north]) => {
  const x = east - origin[0], y = north - origin[1];
  return [x * xAxis[0] + y * xAxis[1], y * xAxis[0] - x * xAxis[1]];
};

const rings = bagRD().map(r => r.map(local));
// Smalle portaalvinnen van 36 cm verbreden rond hun as. Bij de kleine hof
// de haarspeld van 10 cm vervangen door de doorgaande rand van de ronding.
for (const [i, x] of [[5, -113.59], [29, -91.11]]) {
  for (let k = 0; k < 4; k++) rings[0][i + k][0] = x + (k < 2 ? -0.55 : 0.55);
}
rings[2][15] = [-82.39, 52.15];
const footprint = new CrossSection(rings, "EvenOdd");
const parts = [];
const block = (...args) => parts.push(box(...args));
const hall = (x0, y0, x1, y1, nap) => block(x0, y0, 0, x1, y1, above(nap));

// De nokstroken zijn minimaal 0,98 m breed voor de bovenste printlagen.
// Extrusie langs X of Y van een in dwarsrichting gemeten daklijn, ook voor
// geknikte profielen. De onderzijde loopt door tot in het dragende bouwdeel.
function roof(axis, start, end, profile, bottom = 0) {
  const section = [[profile[0][0], bottom], [profile.at(-1)[0], bottom], ...profile.slice().reverse()];
  const solid = prism(section, 0, end - start).rotate([90, 0, 0]);
  parts.push(axis === "y" ? solid.translate([0, end, 0])
    : solid.rotate([0, 0, 90]).translate([start, 0, 0]));
}
function ridge(axis, start, end, centre, width, eave, peak, cap) {
  const top = [[centre - cap / 2, peak], [centre + cap / 2, peak]];
  roof(axis, start, end, [[centre - width / 2, eave], ...top, [centre + width / 2, eave]], eave - 0.48);
}
function curb(x, y, w, d, z, top, inset = 0.32) {
  const ring = k => rect(x - w / 2 + k, y - d / 2 + k, x + w / 2 - k, y + d / 2 - k);
  parts.push(hull([...ring3(ring(0), z), ...ring3(ring(0), top - 0.48), ...ring3(ring(inset), top)]));
}
function fan(x, y, z, top, radius = 0.91) {
  parts.push(prism(circle([x, y], radius, 12), z, top));
}
function plant(x, y, w, d, z, top) {
  block(x - w / 2, y - d / 2, z, x + w / 2, y + d / 2, top);
  if (Math.min(w, d) > 2.9) {
    for (const sign of [-1, 1]) fan(x + sign * w * 0.23, y, top - 0.25, top + 0.4, 0.71);
  }
}

// Westelijk paar. Aan de binnenplaats zijn de dwarslichten, hoge
// kopwand, verdiepte naad en het begin van de tweede hal meetbaar.
function west() {
  hall(-239, -111, -123.31, 15.45, 11.63);
  for (const y of series(10, 7.46, -12)) {
    ridge("x", -232.85, -126.05, y, 6.56, above(11.62), above(14.03), 0.98);
  }
  hall(-239, -111, -234.1, 15.45, 14.37);
  hall(-126.31, -111, -123.31, 15.45, 14.39);
  hall(-239, 12.62, -123.31, 15.45, 14.39);
  hall(-239, -111, -123.31, -104.8, 14.31);
  for (const x of [-222, -192.5, -162.9, -133.3]) {
    plant(x, 11.92, 4.7, 3.04, 9.1, 13.28);
    curb(x, -102.74, 4.5, 2.9, 9, 11.53);
  }
  hall(-124.1, -21.2, -117, -0.21, 6.94);
  hall(-239, 15.3, -120, 20.7, 9.04);
  roof("x", -237.85, -119.5, [[19.37, 12.77], [69.55, 13.31], [121, 12.76]]);
  hall(-251, 29.8, -236.2, 122, 11.58); // lagere kop
  for (const y of [20.4, 119.17]) block(-236.45, y - 0.61, 11.8, -120.65, y + 0.61, 13.3);
  for (const x of series(6, -227, 19.6)) {
    for (const y of [37.6, 100.7]) curb(x, y, 3.8, 3.4, 12.4, 14.07);
    plant(x, 69.55, 5.3, 3.35, 12.85, 14.48);
  }
  // Dwarsverbinding, lagere vestibule en de hoek naast de hof.
  hall(-125, -111, -80.8, -66.32, 10.77);
  hall(-114.23, -100.2, -90.54, -61.9, 12.86);
  ridge("y", -99, -64.8, -102.39, 15.7, 10.79, 12.49, 1.25);
  for (const x of [-105.36, -99.37]) fan(x, -105.72, 7.95, 9.19, 2.48);
  hall(-121, 19.46, -109.48, 119, 12.42);
  hall(-121, 62.09, -81, 74.4, 10.85);
  ridge("x", -114, -81.8, 68.12, 8.3, 8.78, 10.38, 1.05);
  // Schuin tracé tussen de twee hoven.
  parts.push(prism([[-120, 59], [-81, 27], [-79.6, 41], [-111, 66], [-120, 65]], 0, 10.94));
  hall(-89.5, 49.2, -81.4, 60, 5.69);
  hall(-89.5, 54.83, -81.4, 60, 15.43);
}

// Centrale hal. De luchtfoto toont de naad tussen het licht aflopende
// zuidwestelijke veld en het vlakke dak met tonlicht en een L-vormig kanaal.
function centre() {
  roof("x", -81.33, 0.41, [[-110, 12.52], [-49.84, 12.82], [44.62, 12.86]]);
  block(-81.3, -110, 11.7, 0.41, -107.38, 12.93);
  block(-81.3, -50.46, 12.3, 0.41, -49.26, 13.13);
  block(-0.88, -108, 12, 0.41, 44.62, 13.16);
  // Pijl 72 cm over 21.6 m. Gebogen profiel en dwarse glasroeden.
  const barrel = rise => series(13, -6, 1).map(k => [-30.47 + 1.8 * k, 15.11 + rise - 0.72 * (k / 6) ** 2]);
  roof("y", -10.36, 16.97, barrel(0), 12.3);
  for (const y of series(9, -10.16, 3.24)) roof("y", y, y + 1.01, barrel(0.27), 13.97);
  parts.push(prism([[-40.3, -10], [-36.5, -13.69], [-27, -13.69], [-25, -10]], 12.45, 14.29));
  curb(-27.7, -14.1, 4.1, 7.6, 12.56, 13.97);
  parts.push(prism([[-19.1, 23.88], [-14.45, 23.88], [-14.45, -20.1],
    [-17.2, -20.1], [-17.2, -18.2], [-16.36, -18.2], [-16.36, 21.96], [-19.1, 21.96]], 12.6, 14.51));
  for (const y of [-1.25, 4, 9.25]) block(-19.98, y - 0.56, 12.4, -15.62, y + 0.56, 13.91);
  for (const [x, y, w, d, z] of [
    [-77.3, -49.91, 4.8, 1.95, 15.19], [-66.4, -58.6, 4, 3.32, 13.8],
    [-39.4, -49.74, 5.3, 2.26, 14.71], [-61.5, -73.3, 2.05, 3.43, 14.93],
    [-4.1, -26.6, 2.85, 5.92, 14.54], [-40.4, -79.63, 2.4, 5.69, 14.44],
    [-11.6, -55.34, 3.32, 5.13, 15.47], [-64.9, -32.1, 1.55, 2.4, 14.55],
  ]) plant(x, y, w, d, 12.12, z);
  for (const x of [-52.56, -27.82]) {
    for (const y of [-73.2, -79.49]) curb(x, y, 3.1, 2.14, 12.19, 13.64);
  }
  for (const x of [-52.41, -47.14, -41.97, -36.8, -31.63, -26.46]) {
    for (const y of [-92.41, -97.65]) fan(x, y, 12.18, 13.42, 0.78);
  }
  // Dwarsvoeg en aansluitingen naar de smalle hoge vleugel.
  hall(-80.1, 44, 1.4, 52.56, 5.67);
  hall(-76.5, 43.86, -61.14, 53.1, 13.32);
  hall(-61.3, 44, -49.88, 52.8, 15.04);
  block(-7.52, 48.02, 3.2, 0.92, 49.14, 4.97);
  roof("y", 51.68, 139, [[-83.62, 13.31], [-40.19, 13.06]]);
  for (const [x, y] of [[-64.97, 75.1], [-58.54, 55.8], [-45.16, 87.9], [-77.4, 94.37]]) {
    fan(x, y, 12.7, 14.53, 0.86);
  }
  for (const x of [-66.5, -64.31, -62.12]) {
    for (const y of [59.24, 61.54, 63.84, 66.14]) fan(x, y, 12.7, 14.07, 0.77);
  }
  for (const x of [-70.35, -50.32]) {
    for (const y of [76.15, 98.9, 121.65]) curb(x, y, 2.9, 2.94, 12.6, 13.82);
  }
  // Schacht en ronde uitbouw aan de driehoekige hof.
  hall(-82.5, 33.05, -79.3, 42.96, 14.89);
  fan(-85.61, 56.76, 3.1, 13.68, 2.32);
}

function lowHalls() {
  // Galerij en haar zes lichtkoepels.
  roof("y", -11.92, 44.37, [[0.15, 8.67], [48.3, 8.54]]);
  for (const x of [7.56, 21.64, 34.58]) {
    for (const y of [8.6, 21.99]) curb(x, y, 2.75, 2.75, 8.25, 10.13, 0.53);
  }
  for (const [x, y] of [[3.52, -10.52], [38.74, -10.3], [38.74, 41.3], [7.64, 45.92]]) {
    curb(x, y, 2.15, 2.09, 8.13, 10.41);
  }
  hall(0.21, -110, 5.48, -11.4, 7.17);
  hall(0.21, -110, 5.48, -101.78, 9.81);
  for (const y of [-96.2, -83.3, -67.3, -17.48]) block(0.2, y - 1.12, 4.6, 5.4, y + 1.12, 6.72);
  roof("x", 5.08, 92.15, [[-110, 8.72], [-59.89, 8.99], [-11.13, 8.78]]);
  for (const x of series(6, 12.55, 14.36)) {
    curb(x, -59.89, 2.71, 2.42, 8.56, 11.15);
  }
  block(5.1, -60.49, 8.6, 91.08, -59.29, 9.24);
  block(5.1, -12.59, 8.39, 91.08, -11.35, 9.41);
  hall(91.9, -110, 100.96, -11, 5.38);
  hall(91.9, -37.13, 97.31, -16.8, 10.82);
  hall(91.9, -110, 100.96, -40.05, 7.59);
  plant(93.91, -21.09, 3.09, 3.32, 8.42, 9.97);
  // Vierzijdig afgeschuinde opbouw, flauwe knik in het bovenste dak.
  hall(-41, 51.72, 34.7, 139, 10.65);
  hall(0, 44.11, 34.62, 52.12, 10.58);
  hall(29.92, 44.11, 48, 48.41, 7.02);
  parts.push(hull([
    ...ring3(rect(-34.9, 61.32, 34.1, 125.25), 8.5),
    ...ring3(rect(-31.23, 65.51, 30.44, 121.09), 12.53),
    [-31.23, 93.3, 12.84], [30.44, 93.3, 12.84],
  ]));
  for (const x of [-25.52, 24.44]) curb(x, 63.47, 3.21, 4.51, 8.33, 12.58);
  for (const y of [82.54, 103.82]) {
    plant(32.75, y, 2.31, 3.56, 8.32, 13.68);
    plant(38.08, y, 2.26, 3.93, 13.31, 15.18);
  }
}

// Langs de grote hof staan twee verschillende reeksen kappen.
// Noordoost meet x=52.2, 62.2, 72.2, 82.2. Aan de overkant valt de
// eerste nok samen met het midden van de eerste twee BAG-stijlen.
const wideBays = series(4, 129.54, 28);
function east() {
  hall(33.91, 47.96, 210, 140, 16.09);
  for (const x of series(15, 52.22, 10)) {
    ridge("y", 50.46, 136.25, x, 5.79, 14.01, 17.09, 0.98);
  }
  for (const x of [46.52, 197.84]) {
    for (const y of [54.82, 93.52, 132.19]) plant(x, y, 2.67, 4.86, 13.41, 15.97);
  }
  for (const y of [48.73, 137.97]) block(34.15, y - 0.63, 13.5, 210, y + 0.63, 14.47);
  hall(189.17, -13.1, 199.42, 48.14, 9.84);
  ridge("y", -12.64, 48.76, 194.19, 6.09, 7.76, 9.74, 1.18);

  hall(100.13, -110, 124.62, -95.84, 10.77);
  roof("x", 100.13, 244.91, [[-97.36, 12.22], [-54.06, 13.12], [-11.02, 12.27]]);
  hall(99.92, -97.5, 102.47, -11.12, 14.67);
  for (const x of wideBays) {
    // De nok loopt mee omhoog met het hoofddak.
    const rib = (y, z) => [[x - 4.61, y, z], [x - 0.49, y, z + 3.32],
      [x + 0.49, y, z + 3.32], [x + 4.61, y, z]];
    parts.push(hull([...rib(-97.21, 12.13), ...rib(-54.06, 12.98), ...rib(-11.09, 12.14),
      ...ring3(rect(x - 4.61, -97.21, x + 4.61, -11.09), 11.84)]));
    for (const y of [-85.47, -22.52]) {
      for (const dx of [-8.71, 8.71]) curb(x + dx, y, 3.04, 4.07, 11.95, 13.49);
    }
  }
  hall(243.46, -80, 252, -28, 10.42);
  for (const y of [-77.54, -30.54]) block(244, y - 1.04, 7.9, 252, y + 1.04, 9.26);
}

west();
centre();
lowHalls();
east();
// Snij alle dakvolumes af langs de BAG-gevels en laat de drie hoven open.
// Het laagste doorlopende deel sluit ook de naden in de overdekte straten.
// De binnengevel wijkt boven de lagere randstrook circa 2,35 m terug.
const setback = prism([[-82, 6.78], [-78.88, 9.41], [-78.88, 19], [-82, 19]], 0, 73.49)
  .rotate([90, 0, 0]).translate([0, 32.67, 0]);
const core = union([box(-251, -111, 0, 252, 140, 3.21), ...parts])
  .intersect(footprint.extrude(22)).subtract(setback);

// Een gevel volgt de echte BAG-lijn. s langs de gevel, t naar binnen.
// Alle dagkanten sluiten bovenaan schuin, alle luifels groeien uit de muur.
const cuts = [], relief = [];
function facade([x, y], [u, v], draw) {
  const angle = Math.atan2(v - y, u - x) * 180 / Math.PI;
  const length = Math.hypot(u - x, v - y);
  function profile(target, s, width, yz) {
    target.push(prism(yz, s - width / 2, s + width / 2)
      .rotate([90, 0, 0]).rotate([0, 0, 90 + angle]).translate([x, y, 0]));
  }
  const pane = (s, w, sill, head, depth = 0.37) =>
    profile(cuts, s, w, [[-0.8, sill], [depth, sill], [depth, head - 1.34 * depth], [-0.8, head + 1.072]]);
  const ledge = (s, w, top, depth, fascia = 0.93) =>
    profile(relief, s, w, [[0.56, top - fascia - 1.34 * (depth + 0.56)],
      [-depth, top - fascia], [-depth, top], [0.56, top]]);
  const post = (s, w, h) => profile(relief, s, w, [[0.48, 0], [-0.34, 0], [-0.34, h], [0.48, h]]);
  // Kruiskozijnen van de foyer, met een verzwaard doorgaand kalf.
  function glass(s, w, bottom, top, count, transom = true) {
    const pitch = (w + 0.97) / count;
    for (let k = 0; k < count; k++) {
      const centre = s + (k - (count - 1) / 2) * pitch;
      if (transom) {
        pane(centre, pitch - 0.97, bottom, top - 2.96);
        pane(centre, pitch - 0.97, top - 1.97, top, 0.32);
      } else pane(centre, pitch - 0.97, bottom, top);
    }
  }
  function loading(s, w) {
    pane(s, w, 0.16, 5.61, 0.4);
    for (const sign of [-1, 1]) post(s + sign * (w / 2 + 0.64), 1.12, 6.43);
    ledge(s, w + 2.46, 7.24, 0.78);
  }
  function doors(s, w) {
    glass(s, w, 0.12, 3.99, 2, false);
    ledge(s, w + 1.56, 5.62, 0.98);
  }
  draw({ length, pane, post, ledge, glass, doors, loading });
}

const [outside, yard, triangle, court] = rings;
// Per gevelfunctie een eigen ritme. De vakverdeling onder de kappen
// volgt de nokassen. De invulling onder de daklijn is een schaalschatting.
function bays(a, b, count, height, style, start = 0, stop) {
  facade(a, b, ({ length, pane, post, ledge, glass, doors, loading }) => {
    const pitch = ((stop ?? length) - start) / count;
    for (let i = 0; i < count; i++) {
      const s = start + pitch * (i + 0.5);
      const width = pitch - 2.11;
      if (style === "foyer") {
        if (i % 4 === 1 || i === count - 2) {
          doors(s, Math.min(6.6, width - 0.35));
          glass(s, width, 6.06, height - 1.32, 3, false);
        } else {
          glass(s, width, 0.98, height - 1.32, 3);
        }
        if (i) post(s - pitch / 2, 1.12, height - 0.54);
      } else if (style === "link") {
        glass(s, width, 1.08, height - 1.15, 2, false);
      } else {
        const dock = style === "yard" ? i % 3 !== 1 : i % 4 === 1;
        if (dock) loading(s, Math.min(6.1, pitch - 3.87));
        else if (i % 3 === 0) doors(s, Math.min(width - 1.5, 4.65));
        else pane(s, width - 1.25, 1.1, 5.35, 0.32);
        if (height >= 10.1) glass(s, width, height - 3.65, height - 1.32, 2, false);
        if (i && style !== "yard") post(s - pitch / 2, 1.09, height - 0.59);
      }
    }
  });
}
const edge = (i, j, ...args) => bays(outside[i], outside[j], ...args);

// Zuidwest. De twee ronde tochtsluizen krijgen eigen radiale stijlen.
edge(0, 1, 5, 11.91, "hall");
edge(2, 3, 5, 11.91, "hall");
for (const [a, b] of [[4, 5], [32, 33]]) edge(a, b, 1, 8.53, "foyer");
for (const [a, b] of [[8, 9], [28, 29]]) {
  facade(outside[a], outside[b], ({ glass, length }) => glass(length / 2, 3.51, 0.95, 7.5, 2));
}
for (const cx of [-105.36, -99.37]) {
  for (const deg of [-49, 0, 49]) {
    const t = deg * Math.PI / 180;
    const point = s => [cx + 2.41 * Math.sin(t) + s * Math.cos(t), -105.72 - 2.41 * Math.cos(t) + s * Math.sin(t)];
    facade(point(-1), point(1), ({ pane }) => {
      pane(1, 1.08, 0.21, 3.85, 0.39);
      pane(1, 1.08, 4.96, 7.43, 0.34);
    });
  }
}
edge(34, 35, 8, 12.41, "hall");
edge(36, 37, 6, 8.63, "yard", 1.01, 86.26);
edge(37, 38, 2, 10.18, "foyer", 10.12);
edge(40, 41, 2, 12.18, "hall");
edge(44, 45, 2, 12.18, "hall");
edge(42, 43, 5, 8.27, "foyer");
edge(48, 49, 6, 7.69, "link");
edge(50, 51, 8, 13.82, "hall");

// Vier stijlenparen uit de BAG, met laaddeur en bovenlichten.
function portalWall(a, b, centres, x0, x1) {
  facade(a, b, ({ pane, ledge, glass }) => {
    const sign = Math.sign(b[0] - a[0]);
    const pos = x => (x - a[0]) * sign;
    for (const x of centres) {
      // De smalle ronde consoles van de BAG krijgen een printbare diameter.
      for (const dx of [-3, 3]) {
        const cy = a[1] + (x + dx - a[0]) * (b[1] - a[1]) / (b[0] - a[0]);
        relief.push(prism(circle([x + dx, cy], 0.71, 16), 0, 13.49));
      }
      pane(pos(x), 4.39, 0.13, 6.02, 0.4);
      ledge(pos(x), 5.06, 7.42, 0.65);
      glass(pos(x), 4.61, 8.58, 11.14, 2, false);
    }
    const bounds = [x0, ...centres, x1];
    for (let i = 1; i < bounds.length; i++) {
      const left = bounds[i - 1] + 4.78, right = bounds[i] - 4.78;
      if (right - left < 6.3) continue;
      const s = pos((left + right) / 2);
      glass(s, right - left, 8.31, 10.86, Math.round((right - left) / 3.52), false);
      for (const dx of [-1.77, 1.77]) pane(s + dx, 2.41, 0.18, 4.42);
    }
  });
}
portalWall(outside[39], outside[40], wideBays, 124, 243);
portalWall(yard[11], yard[12], wideBays.slice(0, 3), 101, 189);
portalWall(outside[47], outside[48], [wideBays[3]], 199, 243);

// Doorlopende puien aan de noordoostzijde. Om de paar vakken een
// verdiept deurenpaar met een schuin ondersteunde, verzwaarde luifel.
edge(51, 52, 8, 13.96, "foyer");
edge(52, 53, 9, 13.96, "foyer");
edge(55, 56, 7, 8.45, "foyer", 0.31, 67.98);
edge(55, 56, 2, 12.98, "foyer", 70.56);
edge(59, 60, 1, 12.98, "foyer");
edge(60, 61, 6, 12.98, "hall");
edge(61, 62, 3, 8.65, "link");
edge(62, 63, 4, 10.27, "foyer");
edge(65, 66, 9, 12.62, "foyer");
edge(66, 67, 2, 12.62, "foyer", 0, 22.65);
edge(66, 67, 1, 9.41, "foyer", 24.62);
edge(67, 68, 8, 9.48, "yard");
edge(68, 69, 1, 9.48, "yard");
edge(69, 0, 11, 12.11, "hall", 17.12);

// De laadplaatsen en de schuine verbinding zijn van boven volledig zichtbaar.
bays(yard[1], yard[2], 5, 8.41, "yard", 1.04, 54.41);
bays(yard[2], yard[10], 14, 13.94, "yard");
bays(yard[10], yard[11], 6, 7.62, "link");
bays(yard[13], yard[1], 4, 8.68, "yard");
bays(court[1], court[2], 4, 12.21, "yard");
bays(court[3], court[4], 2, 4.81, "link");
bays(court[5], court[6], 1, 12.21, "hall", 0.42, 14.33);
bays(court[7], court[8], 4, 10.22, "hall");
bays(court[9], court[10], 5, 10.8, "link");
bays(court[10], court[11], 7, 7.39, "yard", 0.78, 72.62);
bays(court[10], court[11], 2, 12.61, "yard", 75.14);
facade([-78.88, 32.67], [-78.88, -40.82], ({ glass }) => {
  for (const s of series(7, 5.25, 10.49)) glass(s, 8.19, 10.11, 11.99, 2, false);
});
bays(court[13], court[14], 2, 10.62, "foyer");
bays(triangle[0], triangle[1], 3, 8.61, "link");
bays(triangle.at(-1), triangle[0], 4, 10.81, "link");

const solid = union([core.subtract(union(cuts)), ...relief]).simplify(0.001);
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 3) {
  throw Error(`Ongeldig model: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhang = downFaces(solid, 0);
if (overhang.length) throw Error("Overhang boven 45° " + JSON.stringify(overhang));
if (scale !== 1000) throw Error("Dit model is ontworpen voor 1:1000.");

const catalog = {
  name: "Jaarbeurshallen Utrecht",
  origin, xAxis,
  groundOffsetMetres: -0.3,
  groundSamplePoints: [[-110, 4], [-104, -16], [-92, 28], [58, 5], [75, 31], [96, 9], [-10, -115], [12, -114]],
  replacesBuildings: ["NL.IMBAG.Pand.0344100000021405"],
  showcase: { place: "Utrecht", category: "architectuur", added: "2026-12-13" },
  description: "De oorsprong ligt op maaiveld in de centrale hal van de Utrechtse Jaarbeurs. De lokale X-as volgt de lange gevels naar het zuidoosten, Y wijst naar het noordoosten. Drie hoven scheiden de hallen met zadeldaklichten, ondiepe kappen, een gebogen lichtstraat en lagere verbindingen. De ronde entreepartijen, vliesgevels en laaddeuren zijn in reliëf uitgevoerd. De buitenste dakvelden en kozijnindeling zijn geschat. Interieurs, dunne installaties en open onderdoorgangen zijn weggelaten.",
  realWorld: {
    groundNapM: ground,
    bagAreaM2: 95005.8,
    lengthM: 499.49, widthM: 247.59,
    centralRoofM: 12.82, barrelCrownM: 15.11, lowHallRidgeM: 8.99,
    northEastEavesM: 14.04, northEastRidgeM: 17.09, northEastPitchSpacingM: 10,
    southEastBaySpacingM: 28, southEastRidgeM: 16.3,
    dataExtentRD: [135440.8, 455070.91, 135640.8, 455270.91],
    estimated: "Aantal en lengte van de buitenste kappen, maaiveld buiten de uitsnede, gevelinvulling en niet-zichtbare installaties.",
  },
  sources: [
    "https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=bag:pand&outputFormat=application/json&srsName=EPSG:28992&bbox=135440.8,455070.91,135640.8,455270.91,EPSG:28992",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dtm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=135440.8,455070.91,135640.8,455270.91&WIDTH=400&HEIGHT=400",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dsm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=135440.8,455070.91,135640.8,455270.91&WIDTH=400&HEIGHT=400",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=Actueel_orthoHR&CRS=EPSG:28992&BBOX=135440.8,455070.91,135640.8,455270.91&WIDTH=1250&HEIGHT=1250&FORMAT=image/png",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000021405",
  ],
};
await writeLandmark({ slug, nodes: [["building:Jaarbeurshallen", solid]], base: 0, catalog });

// PDOK / Kadaster, BAG Pand 0344100000021405 in EPSG:28992.
// Tussenpunten op rechte stukken en submillimeterdetails op printschaal
// vereenvoudigd. De ronde stijlen van de zuidoosthal staan bij east().
function bagRD() {
  return [
    // Buitenom, langs de twee ronde entreepartijen
    [
      [135290.04, 455241.2], [135333.444, 455204.477], [135333.11, 455204.083],
      [135376.258, 455167.587], [135378.361, 455170.064], [135385.676, 455163.882],
      [135384.732, 455162.8], [135385.006, 455162.561], [135385.957, 455163.657],
      [135390.261, 455160.022], [135389.883, 455159.459], [135389.652, 455158.617],
      [135389.736, 455157.747], [135390.125, 455156.965], [135390.767, 455156.373],
      [135391.578, 455156.048], [135392.451, 455156.034], [135393.272, 455156.333],
      [135393.933, 455156.904], [135394.837, 455156.147], [135394.462, 455155.594],
      [135394.225, 455154.754], [135394.303, 455153.885], [135394.686, 455153.101],
      [135395.324, 455152.505], [135396.132, 455152.177], [135397.005, 455152.158],
      [135397.826, 455152.452], [135398.489, 455153.02], [135402.83, 455149.365],
      [135401.892, 455148.247], [135402.166, 455148.013], [135403.119, 455149.116],
      [135410.4, 455142.965], [135408.377, 455140.559], [135469.929, 455088.441],
      [135474.13, 455084.863], [135540.145, 455028.7], [135564.9, 455007.707],
      [135572.991, 455017.202], [135663.642, 454940.05], [135675.072, 454953.477],
      [135680.885, 454948.529], [135713.237, 454986.535], [135708.641, 454990.436],
      [135719.888, 455003.65], [135718.675, 455004.687], [135718.863, 455004.907],
      [135685.11, 455033.637], [135723.809, 455079.237], [135731.336, 455072.851],
      [135789.541, 455141.639], [135723.6, 455197.408], [135656.218, 455254.482],
      [135654.534, 455252.49], [135651.101, 455255.571], [135581.641, 455314.421],
      [135580.589, 455313.207], [135575.075, 455318.089], [135577.094, 455320.454],
      [135566.634, 455329.559], [135525.194, 455280.932], [135504.656, 455297.865],
      [135533.114, 455332.28], [135525.693, 455338.529], [135526.874, 455339.931],
      [135455.783, 455400], [135428.71, 455423.03], [135371.206, 455355.485],
      [135380.334, 455347.754],
    ],
    // Grote laadplaats
    [
      [135577.76, 455124.49], [135569.435, 455131.408], [135608.218, 455177.131],
      [135612.846, 455173.128], [135629.142, 455159.276], [135639.724, 455150.429],
      [135649.298, 455142.198], [135658.384, 455134.611], [135666.552, 455127.565],
      [135683.571, 455113.373], [135716.621, 455085.301], [135677.945, 455039.756],
      [135629.953, 455080.596], [135603.333, 455103.082], [135603.161, 455102.88],
    ],
    // Driehoek naast de schuine verbinding
    [
      [135497.461, 455289.502], [135518.425, 455272.218], [135516.15, 455269.22],
      [135511.24, 455273.35], [135507.22, 455268.61], [135506.709, 455267.74],
      [135506.493, 455266.754], [135506.595, 455265.75], [135507.003, 455264.827],
      [135507.678, 455264.077], [135508.552, 455263.574], [135509.54, 455263.367],
      [135510.543, 455263.477], [135511.462, 455263.894], [135512.11, 455264.46],
      [135511.882, 455263.911], [135513.962, 455262.018], [135509.09, 455256.25],
      [135507.667, 455257.457], [135504.072, 455253.217],
    ],
    // Westelijke binnenplaats
    [
      [135410.33, 455193.042], [135402.936, 455199.288], [135433.08, 455234.867],
      [135437.284, 455231.319], [135450.573, 455247], [135446.386, 455250.574],
      [135459.216, 455265.675], [135461.931, 455263.311], [135489.661, 455295.933],
      [135492.277, 455293.776], [135500.328, 455248.802], [135435.223, 455171.955],
      [135427.778, 455178.25], [135430.903, 455181.946], [135413.459, 455196.72],
    ],
  ];
}
