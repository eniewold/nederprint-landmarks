import { box, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "gerardus-majellakerk-eindhoven";
const origin = [162108, 381288];
const angle = -7.25 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 19.30;
const base = -0.45;
const z = (nap) => nap - groundNap;

function roofed(outline, planes, bottom = base) {
  return planes.reduce((solid, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / n, b / n, -1 / n], -z(c) / n);
  }, prism(outline, bottom, z(70)));
}
function alongX(ridgeY, ridgeNap, southSlope, northSlope = southSlope) {
  return [[0, southSlope, ridgeNap - southSlope * ridgeY],
    [0, -northSlope, ridgeNap + northSlope * ridgeY]];
}
function alongY(ridgeX, ridgeNap, slope) {
  return [[slope, 0, ridgeNap - slope * ridgeX], [-slope, 0, ridgeNap + slope * ridgeX]];
}
function endHips(edges, [rx, ry], eaveNap, ridgeNap) {
  return edges.slice(1).map(([x1, y1], i) => {
    const [x0, y0] = edges[i];
    const nx = y0 - y1, ny = x1 - x0;
    const k = (ridgeNap - eaveNap) / (nx * (rx - x0) + ny * (ry - y0));
    return [k * nx, k * ny, eaveNap - k * (nx * x0 + ny * y0)];
  });
}
function square(x, y, halfX, halfY = halfX) {
  return rect(x - halfX, y - halfY, x + halfX, y + halfY);
}
function loft(parts) {
  return hull(parts.flatMap(([ring, height]) => ring3(ring, z(height))));
}

// Hoog middenschip met eigen westgevel en de lage lessenaarskappen van
// de zijbeuken. Alle doorsneden lopen als vlak door tot aan de koorovergang.
const naveRidge = 40.23;
const nave = roofed(rect(-21.60, -7.90, 18.59, 9.30), alongX(0.65, naveRidge, 1.16, 1.17));
const northAisle = roofed(rect(-21.53, 8.76, 17.91, 13.41), [[0, -0.60, 33.30]]);
const southAisle = roofed(rect(-21.35, -12.09, 18.19, -7.41), [[0, 0.615, 32.67]]);

// Vooruitspringende zadeldaken per lage travee en de twee grotere
// dwarsvolumes aan beide zijden.
const longBays = [
  [-17.79, -21.07, -14.51], [-11.30, -14.58, -8.03], [-4.855, -8.15, -1.55],
  [1.73, -1.62, 5.08], [8.40, 5.04, 11.89], [14.94, 11.87, 18.09],
];
const sideChapelRoofs = [];
for (const [i, [cx, left, right]] of longBays.entries()) {
  const east = i === longBays.length - 1;
  const wide = i === 3 || i === 4;
  const southEnd = wide ? -16.37 : east ? -14.28 : -12.09;
  const northEnd = wide ? 17.61 : east ? 12.90 : 13.41;
  const ridgeNap = 27.78;
  sideChapelRoofs.push(
    roofed(rect(left, southEnd, right, -7.65), alongY(cx, ridgeNap, 0.81)),
    roofed(rect(left, 9.08, right, northEnd), alongY(cx, ridgeNap, 0.81)),
  );
  if (wide) {
    // De verhoogde middenvelden in deze twee gevels dragen hun eigen
    // doorlopende dakvlak tot aan de topgevel.
    sideChapelRoofs.push(
      roofed(rect(cx - 1.76, -17.59, cx + 1.76, -15.96), alongY(cx, ridgeNap, 0.81)),
      roofed(rect(cx - 1.70, 17.38, cx + 1.93, 18.81), alongY(cx, ridgeNap, 0.81)),
    );
  }
}

const choirEnd = [[25.60, -5.76], [29.34, -2.05], [29.33, 3.35], [25.64, 7.04]];
const choir = roofed([[18.15,-7.41], [20.01,-7.41], ...choirEnd, [18.14, 7.31]], [
  ...alongX(0.65, 36.68, 1.25, 1.22),
  ...endHips(choirEnd, [23.19, 0.65], 28.83, 36.68),
]);
const northSacristy = roofed(rect(17.67, 6.54, 25.61, 12.92), [
  ...alongY(22.03, 32.03, 0.88), [0, -1.18, 45.68], [0, 1.26, 19.39],
]);
const southSacristy = roofed(rect(18.07,-14.82,25.64,-5.75), [
  ...alongY(21.89, 28.28, 1.01), [0, 1.04, 39.84], [0, -0.88, 20.25],
]);
const sideEntries = [
  prism([[-7.44,-11.89],[-2.40,-11.89],[-2.40,-13.07],[-3.83,-14.18],[-3.83,-14.70],
    [-6.27,-14.70],[-6.27,-14.09],[-7.42,-12.95]], base, z(22.48)),
  prism([[-6.98,13.21],[-2.03,13.21],[-2.03,14.63],[-3.43,15.46],[-3.43,15.98],
    [-5.87,15.98],[-5.87,15.51],[-6.98,14.40]], base, z(22.52)),
  prism(rect(11.45,-14.28,18.10,-11.90), base, z(22.40)),
];

// Westelijke arcade, met drie kleinere dakgevels erachter. De binnenzijde
// van de bogen loopt op 1:1000 schuin toe, zodat de overdekking printbaar is.
const portico = prism(rect(-26.18,-7.58,-21.52,8.76), base, z(23.86));
const portalGables = [-4.47, 0.63, 5.73].map((y, i) =>
  roofed(rect(-24.71,y-2.42,-21.33,y+2.42), alongX(y, i === 1 ? 29.67 : 28.93, 1.17)));
const steps = [
  box(-27.07,-7.66,base,-25.99,8.83,z(19.49)),
  box(-26.70,-7.66,base,-25.97,8.83,z(19.67)),
  box(-26.42,-7.66,base,-25.95,8.83,z(19.83)),
];
const portalCaps = [-7.12,-4.89,-2.71,2.77,4.96,7.15].map((y) =>
  loft([[rect(-26.12,y-.45,-25.47,y+.45),23.62],
    [rect(-26.12,y-.45,-25.47,y+.45),24.30]]));
const smallTowerCentre = [-24.12, 10.99];
const smallTowerFoot = rect(-26.74,8.69,-21.35,13.40);
const smallTower = union([
  prism(smallTowerFoot, base, z(28.56)),
  loft([[smallTowerFoot,28.20],[rect(-26.95,8.49,-21.18,13.61),28.56],[rect(-26.95,8.49,-21.18,13.61),28.64]]),
  hull([...ring3(rect(-26.95,8.49,-21.18,13.61),z(28.56)),
    [...smallTowerCentre,z(32.20)]]),
]);
const roundChapelCentre = [-23.80,13.19];
const roundPlan = circle(roundChapelCentre, 2.55, 24);
const roundChapel = union([
  prism(roundPlan, base, z(24.77)),
  hull([...ring3(roundPlan,z(24.72)), [...roundChapelCentre,z(27.27)]]),
]);

// Vierkante toren, geprofileerde dakvoet en licht geknikte vierzijdige spits.
const tower = [-24.55, -10.94];
const towerFoot = rect(-28.13,-14.53,-21.04,-7.52);
const towerTop = rect(-27.96,-14.35,-21.20,-7.61);
const towerEave = rect(-28.19,-14.58,-21.02,-7.38);
const towerBreak = rect(-27.61,-14.00,-21.61,-7.98);
const bellTower = union([
  prism(towerFoot, base, z(37.72)),
  prism(towerTop, z(37.61), z(53.86)),
  loft([[towerTop,53.35],[towerEave,53.76],[towerEave,54.05]]),
  loft([[towerEave,54.02],[towerBreak,55.32]]),
  hull([...ring3(towerBreak,z(55.29)), [...tower,z(64.55)]]),
]);
const wallBand = (h) => loft([
  [rect(-27.91,-14.30,-21.24,-7.66),h-.46],
  [rect(-28.19,-14.59,-20.97,-7.42),h],
  [rect(-28.19,-14.59,-20.97,-7.42),h+.12],
]);
const bands = [29.03,37.68,44.30,49.70].map(wallBand);
const flue = prism(rect(17.96,-8.32,18.99,-7.22), base, z(37.41));

const ridgeTurret = [17.63,0.66];
const ridgeFoot = square(...ridgeTurret,.73);
const ridgeCap = square(...ridgeTurret,.91);
const ridgeRoof = square(...ridgeTurret,.65);
const ridgeLantern = union([
  prism(ridgeFoot,z(38.26),z(43.86)),
  loft([[ridgeFoot,43.53],[ridgeCap,43.86],[ridgeRoof,44.74]]),
  hull([...ring3(ridgeRoof,z(44.72)),[...ridgeTurret,z(49.03)]]),
]);

function recess([x,y], [nx,ny], front, back, depth, extraRise = .20) {
  const points = (profile,d,rise = 0) => profile.map(([s,h]) =>
    [x + nx*d - ny*s, y + ny*d + nx*s, z(h+rise)]);
  return hull([...points(front,.16,extraRise), ...points(front,0), ...points(back,-depth)]);
}
function arch(at, normal, width, foot, apex, depth = .34) {
  const radius = width/2;
  const h = Math.min(radius, 1.34);
  const ceiling = Array.from({length: 11}, (_, i) => {
    const angle = Math.PI*i/10;
    return [radius*Math.cos(angle), apex-h+h*Math.sin(angle)];
  });
  const outline = (drop) => [[-radius, foot],[radius,foot],...ceiling.map(([x,y])=>[x,y-drop])];
  return recess(at, normal, outline(0), outline(1.19*depth), depth);
}
function disc(at, normal, elevation, radius, depth) {
  return recess(at, normal, circle([0,elevation],radius,24),
    circle([0,elevation],radius-depth*1.17,24), depth);
}
const cuts = [];
for (const y of [-6.58,-4.40,-2.23,0.63,3.49,5.67,7.85]) {
  const wide = y === 0.63;
  cuts.push(arch([-26.18,y],[-1,0],wide ? 2.24 : 1.24,19.83,wide ? 23.45 : 23.19,2.69));
}
for (const [i, y] of [-4.47,.63,5.73].entries()) {
  cuts.push(disc([-24.71,y],[-1,0], i === 1 ? 25.80 : 25.70,.69,.19));
}
for (const [i,y] of [-5.10,-3.18,-1.22,.65,2.52,4.44,6.35].entries()) {
  cuts.push(arch([-21.60,y],[-1,0],1.22,29.28,[33.20,35.42,36.73,36.57,36.73,35.42,33.20][i],.36));
}
cuts.push(arch([-21.60,.65],[-1,0],1.23,36.85,38.93,.36));
for (const x of [-.88,2.17]) {
  cuts.push(arch([-21.60,x],[-1,0],.93,36.68,38.23,.22));
}
for (const y of [9.68,10.94,12.19]) {
  cuts.push(arch([-26.74,y],[-1,0],.91,23.71,25.26,.27));
}
cuts.push(arch([-26.74,10.92],[-1,0],1.30,19.78,23.22,.31));
for (const [nx,ny] of [[-1,0],[1,0],[0,-1],[0,1]]) {
  const x = nx < 0 ? -27.96 : nx > 0 ? -21.20 : tower[0];
  const y = ny < 0 ? -14.35 : ny > 0 ? -7.61 : tower[1];
  const shift = (t) => [x - ny*t, y + nx*t];
  cuts.push(disc([x,y],[nx,ny],51.12,1.08,.33));
  for (const t of [-1.77,0,1.77]) {
    cuts.push(arch(shift(t),[nx,ny],1.13,44.70,49.29,.40));
  }
  for(const t of [-1.09,1.09]) {
    cuts.push(arch(shift(t),[nx,ny],.91,37.98,43.44,.32));
  }
}
for (const [x,y,nx,ny] of [[-28.13,-10.94,-1,0],[-24.55,-14.53,0,-1],[-24.55,-7.52,0,1]]) {
  cuts.push(arch([x,y],[nx,ny],.96,29.31,36.88,.34));
  cuts.push(disc([x,y],[nx,ny],27.71,.56,.18));
  for (const t of [-1.07,0,1.07]) {
    cuts.push(arch([x-ny*t,y+nx*t],[nx,ny],.92,23.30,25.73,.27));
  }
  // Alleen de twee naar het plein zichtbare lage toegangen.
  if(ny <= 0) cuts.push(arch([x,y],[nx,ny],1.18,19.71,22.64,.32));
}
for (const [i,[cx]] of longBays.entries()) {
  const wide = i === 3 || i === 4;
  const southY = wide ? -17.59 : i === 5 ? -14.28 : -12.09;
  const northY = wide ? 18.81 : i === 5 ? 12.90 : 13.41;
  for (const t of [-1.08,0,1.08]) {
    cuts.push(arch([cx+t,southY],[0,-1],.91,23.03,t ? 25.36 : 26.01,.26));
    cuts.push(arch([cx+t,northY],[0,1],.91,23.02,t ? 25.34 : 25.98,.26));
    cuts.push(arch([cx+t,-7.90],[0,-1],.91,28.10,29.88,.24));
    cuts.push(arch([cx+t,9.30],[0,1],.91,28.08,29.87,.24));
  }
}
for (const [x,y,nx,ny] of [[29.335,.64,1,0],[27.49,-3.92,.706,-.708],[27.48,5.19,.706,.708]]) {
  for (const shift of [-1.05,0,1.05]) {
    cuts.push(arch([x-ny*shift,y+nx*shift],[nx,ny],.90,25.68,28.35,.27));
  }
}
for (const x of [19.10,21.26,23.47]) {
  cuts.push(arch([x,12.92],[0,1],.94,22.29,27.56,.29));
  cuts.push(arch([x,-14.82],[0,-1],.94,21.43,24.46,.29));
}
for (const [nx,ny] of [[-1,0],[1,0],[0,-1],[0,1]]) {
  cuts.push(arch([ridgeTurret[0]+nx*.73,ridgeTurret[1]+ny*.73],
    [nx,ny],.83,41.45,43.50,.24));
}

function wallPier(x, y, nx, ny, reach) {
  const cross = (d,h) => [-.46,.46].map((s) => [x+nx*d-ny*s,y+ny*d+nx*s,z(h)]);
  return hull([...cross(-.29,groundNap+base),...cross(reach,groundNap+base),
    ...cross(reach,23.39),...cross(-.29,24.62)]);
}
const gablePiers = [];
for (const x of [-14.51,-8.08,-1.77,5.08,11.91]) {
  gablePiers.push(wallPier(x,-12.09,0,-1,.59), wallPier(x,13.41,0,1,.65));
}
const broadBayPiers = [[-.03,-17.59,0,-1],[3.67,-17.59,0,-1],[6.36,-17.59,0,-1],[10.16,-17.59,0,-1],
  [.05,18.81,0,1],[3.53,18.81,0,1],[6.63,18.81,0,1],[10.30,18.81,0,1]];
for (const [x,y,nx,ny] of broadBayPiers) {
  gablePiers.push(wallPier(x,y,nx,ny,.10));
}

const architecture = union([
  nave,northAisle,southAisle,...sideChapelRoofs,choir,northSacristy,southSacristy,...sideEntries,
  portico,...portalGables,...steps,...portalCaps,smallTower,roundChapel,
  bellTower,...bands,flue,ridgeLantern,...gablePiers,
]).subtract(union(cuts));
// Het herkenbare beeld boven de arcade is als aangehecht reliëf uitgevoerd.
const statue = loft([
  [rect(-21.18,.29,-21.06,1.00),36.97],
  [rect(-21.71,.32,-21.04,.98),37.54],
  [rect(-21.72,.47,-21.04,.83),38.37],
  [rect(-21.51,.49,-21.04,.81),38.65],
]);
const church = union([architecture, statue]).simplify(.003);
const overhangs = downFaces(church,base);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0 || overhangs.length > 0) {
  throw new Error(`Printcontrole: ${church.status()}, ${church.decompose().length} delen, genus ${church.genus()}, overhang ${JSON.stringify(overhangs)}`);
}
const bag = "NL.IMBAG.Pand.0772100000265491";
await writeLandmark({
  slug, base, nodes: [["building:kerk",church]],
  catalog: {
    name: "Gerardus Majellakerk",
    origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[-30,-6],[-29,3],[-28,13],[-15,-14],[4,-19],[14,-16],[11,20],[23,14],[30.4,1],[-13,15]],
    replacesBuildings: [bag],
    description: "Driebeukige Gerardus Majellakerk met zeven open portaalbogen, dwarskapellen, vijfzijdig koor, dakruiter en vierkante toren. +X loopt van het plein naar het koor.",
    realWorld: {groundNapM:groundNap,naveRidgeNapM:naveRidge,choirRidgeNapM:36.68,towerRoofTipNapM:64.55},
    sources: [
      `https://api.3dbag.nl/collections/pand/items/${bag}`,
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://www.eindhoveninbeeld.com/bestandsbeheer/files/Speciale%20onderwerpen/gem%20monumenten/St.%20Gerardusplein%2025.pdf",
      "https://www.gerarduskerk.nl/geschiedenis-van-de-gerarduskerk/",
      "https://commons.wikimedia.org/wiki/Category:Gerardus_Majella,_Eindhoven",
      "https://www.sportcity.nl/eindhoven/gerarduskerk",
    ],
  },
});
