// Langestraat 31 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175325",
  origin: [121279.67,487905.8],
  groundHeight: 44.091,
  groundSamplePoints: [[-2.263,-3.502],[-4.54,-1.932],[0.013,-5.072],[-2.86,-4.367]],
  groundNapM: 1.101,
  parts: [
  {
    vertices: [
      [3.058,-5.537,-0.55],
      [-6.048,0.744,-0.55],
      [-3.331,5.638,-0.55],
      [2.504,1.613,-0.55],
      [6.263,-0.891,-0.55],
      [-4.774,3.041,-0.55],
      [4.632,-3.255,-0.55],
      [-3.331,5.638,6.878],
      [-4.774,3.041,12.092],
      [2.504,1.613,7.063],
      [-6.048,0.744,7.372],
      [6.263,-0.891,7.05],
      [3.058,-5.537,7.109],
      [4.632,-3.255,12.106],
    ],
    faces: [
      [5,2,3],
      [3,4,6],
      [3,0,1],
      [1,5,3],
      [0,3,6],
      [7,2,5],
      [5,8,7],
      [2,7,3],
      [9,3,7],
      [10,5,1],
      [5,10,8],
      [3,9,11],
      [11,4,3],
      [12,1,0],
      [1,12,10],
      [4,11,6],
      [13,6,11],
      [6,13,12],
      [12,0,6],
      [12,8,10],
      [8,12,13],
      [9,7,8],
      [13,11,9],
      [9,8,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.333,5.644],[-6.05,0.749]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.47,0.602],[5.55,7.71,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.35,
    sill: true,
    ledge: 4.99,
  },
  {
    line: [[-6.05,0.749],[3.056,-5.531]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,4.33,0.538],[5.41,7.44,0.538]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "langestraat-31-amsterdam",
  name: "Langestraat 31 (Amsterdam)",
  description: "Langestraat 31 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_1256_Track19_Sphere_00036/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004126?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
