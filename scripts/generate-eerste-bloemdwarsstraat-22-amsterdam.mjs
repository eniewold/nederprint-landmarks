// Eerste Bloemdwarsstraat 22 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168648",
  origin: [120573.43,487450.67],
  groundHeight: 43.415,
  groundSamplePoints: [[3.091,1.243],[4.45,-2.286],[1.733,4.771],[4.071,1.62]],
  groundNapM: 0.425,
  parts: [
  {
    vertices: [
      [4.552,-6.309,-0.55],
      [0.762,-7.74,-0.55],
      [-4.498,6.467,-0.55],
      [-0.883,7.806,-0.55],
      [-0.872,7.704,-0.55],
      [2.48,-7.092,-0.55],
      [-2.973,7.031,-0.55],
      [-0.872,7.704,10.079],
      [-0.883,7.806,10.033],
      [4.552,-6.309,10.154],
      [2.48,-7.092,13.911],
      [-2.973,7.031,13.814],
      [-4.498,6.467,10.913],
      [0.762,-7.74,10.636],
    ],
    faces: [
      [6,1,2],
      [6,3,4],
      [4,0,5],
      [1,6,5],
      [6,4,5],
      [3,8,4],
      [7,4,8],
      [4,7,0],
      [9,0,7],
      [9,5,0],
      [5,9,10],
      [6,11,8],
      [8,3,6],
      [13,2,1],
      [2,13,12],
      [2,12,6],
      [11,6,12],
      [13,1,5],
      [5,10,13],
      [7,8,11],
      [10,9,11],
      [7,11,9],
      [12,10,11],
      [10,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.549,-6.3],[-0.886,7.815]],
    margin: 0.44,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,3.42,0.538],[4.61,6.94,0.538],[7.95,10.27,0.538]],
    depth: 0.41,
    arch: 0,
    crown: 10.91,
    sill: false,
    ledge: 3.94,
  },
  {
    line: [[0.759,-7.731],[4.549,-6.3]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.7,0.72],[3.89,5.55,0.65],[6.56,8.21,0.65],[9.22,10.88,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-bloemdwarsstraat-22-amsterdam",
  name: "Eerste Bloemdwarsstraat 22 (Amsterdam)",
  description: "Eerste Bloemdwarsstraat 22 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 7 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track02_Sphere_00016/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002531?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
