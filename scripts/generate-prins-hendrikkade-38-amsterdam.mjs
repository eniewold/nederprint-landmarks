// Steigerhuisje, Prins Hendrikkade 38. Lokale assen evenwijdig aan de BAG.
if (!process.argv.includes("--scale")) process.argv.push("--scale", "100");
const { hull, rect, ring3, union, writeLandmark } = await import("./efteling-kit.mjs");

const base = -0.55;
// Laat de sokkel aansluiten op het water, ook zonder afzonderlijk steigerdek.
const body = hull([...ring3(rect(-1.2, -1, 1.2, 1), base), ...ring3(rect(-1.2, -1, 1.2, 1), 3.78)]);
const rim = hull([
  ...ring3(rect(-1.18, -0.98, 1.18, 0.98), 3.49),
  ...ring3(rect(-1.34, -1.14, 1.34, 1.14), 3.7),
  ...ring3(rect(-1.34, -1.14, 1.34, 1.14), 3.87),
]);
const panel = (width, low, high, depth) => hull([-0.25, 0.15].flatMap((inset) =>
  rect(-width / 2, low, width / 2, high - inset * 1.4).map(([x, z]) => [x, inset - depth, z])));
const model = union([body, rim]).subtract(union([
  panel(1.86, 1.76, 3.39, 1),
  panel(1.35, 1.76, 3.39, 1.2).rotate([0, 0, 90]),
  panel(1.35, 1.76, 3.39, 1.2).rotate([0, 0, -90]),
  panel(0.94, 0.94, 3.29, 1).rotate([0, 0, 180]),
])).simplify(0.001);

await writeLandmark({
  slug: "prins-hendrikkade-38-amsterdam", title: "Prins Hendrikkade 38 · Steigerhuisje", base,
  nodes: [["building:Steigerhuisje", model]],
  catalog: {
    name: "Prins Hendrikkade 38 · Steigerhuisje", origin: [121701.51, 487859.78], xAxis: [0.58826, 0.80867],
    groundHeight: 42.86, groundSamplePoints: [[-1.6, 0], [1.6, 0], [0, -1.45], [0, 1.45]],
    replacesBuildings: ["NL.IMBAG.Pand.0363100012571271"],
    description: "Klein loket bij de opstapplaats aan de Prins Hendrikkade. De hoogte van circa drie meter boven de steiger en de gevelindeling zijn geschat.",
    sources: [
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1349_Track28_Sphere_00198/equirectangular/panorama_2000.jpg",
    ],
  },
});
