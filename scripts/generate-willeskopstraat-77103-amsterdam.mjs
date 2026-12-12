// Willeskopstraat 77–103 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012108406",
  origin: [127633.19,478642.94],
  groundHeight: 41.873,
  groundSamplePoints: [[1.501,-14.411],[-2.619,-14.412],[5.621,-14.411],[1.501,-15.461]],
  groundNapM: -1.117,
  parts: [
  {
    vertices: [
      [-7.328,15.456,-0.55],
      [4.371,15.46,-0.55],
      [4.371,-1.397,-0.55],
      [9.739,-1.393,-0.55],
      [9.741,-13.072,-0.55],
      [-6.739,-13.074,-0.55],
      [-6.726,-1.022,-0.55],
      [-7.325,-1.018,-0.55],
      [-6.739,-13.074,11.29],
      [9.739,-1.393,11.275],
      [4.371,-1.397,11.28],
      [9.741,-13.072,11.274],
      [-6.726,-1.022,11.291],
      [-7.325,-1.018,11.292],
      [4.371,15.46,11.282],
      [-7.328,15.456,11.293],
    ],
    faces: [
      [6,1,2],
      [2,3,4],
      [2,5,6],
      [6,7,0],
      [5,2,4],
      [1,6,0],
      [2,10,9],
      [9,3,2],
      [3,9,11],
      [11,4,3],
      [8,6,5],
      [6,8,12],
      [12,7,6],
      [7,12,13],
      [0,15,14],
      [14,1,0],
      [11,5,4],
      [5,11,8],
      [1,14,10],
      [10,2,1],
      [13,0,7],
      [0,13,15],
      [10,14,12],
      [11,9,10],
      [12,8,10],
      [15,13,12],
      [11,10,8],
      [15,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.739,-13.063],[9.74,-13.06]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,2.63,0.72],[3.82,5.4,0.65],[6.41,8.0,0.65],[9.01,10.6,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.24,
    sill: false,
    ledge: 3.15,
  },
];

await canalBuilding(survey, facades, {
  slug: "willeskopstraat-77103-amsterdam",
  name: "Willeskopstraat 77–103",
  description: "De gevel aan de waterzijde is circa 16,48 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2018/07/20/TMX7316010203-000850/pano_0000_001484/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
