// Lange Leidsedwarsstraat 47 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168572",
  origin: [120777.38,486351.15],
  groundHeight: 44.115,
  groundSamplePoints: [[5.252,4.642],[4.254,5.749],[6.25,3.534],[6.032,5.345]],
  groundNapM: 1.125,
  parts: [
  {
    vertices: [
      [-6.109,-1.626,-0.55],
      [-6.022,-1.544,-0.55],
      [-6.151,-1.403,-0.55],
      [2.253,5.946,-0.55],
      [6.245,1.517,-0.55],
      [-2.231,-5.985,-0.55],
      [-4.414,0.116,-0.55],
      [-0.393,-4.358,-0.55],
      [2.253,5.946,14.353],
      [-4.414,0.116,14.462],
      [-0.393,-4.358,15.387],
      [-0.393,-4.358,14.407],
      [-4.414,0.116,15.439],
      [-6.109,-1.626,12.077],
      [-2.231,-5.985,11.985],
      [6.245,1.517,14.299],
      [-6.151,-1.403,12.24],
      [-6.022,-1.544,12.242],
    ],
    faces: [
      [7,3,4],
      [1,5,0],
      [1,2,6],
      [3,7,6],
      [5,1,7],
      [1,6,7],
      [6,9,8],
      [8,3,6],
      [9,12,10],
      [10,11,9],
      [14,0,5],
      [0,14,13],
      [3,8,15],
      [15,4,3],
      [2,16,6],
      [9,6,16],
      [12,9,16],
      [16,2,1],
      [1,17,16],
      [14,5,7],
      [11,10,14],
      [14,7,11],
      [15,7,4],
      [7,15,11],
      [0,13,1],
      [17,1,13],
      [8,9,11],
      [11,15,8],
      [10,13,14],
      [17,10,12],
      [12,16,17],
      [13,10,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.239,-1.473],[-2.231,-5.978]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.99,0.635],[4.18,6.14,0.635],[7.15,9.1,0.635],[10.11,12.06,0.635]],
    depth: 0.41,
    arch: 0,
    crown: 12.7,
    sill: false,
    ledge: 3.51,
  },
  {
    line: [[6.245,1.523],[2.253,5.953]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.69,0.63],[3.88,5.56,0.63],[6.57,8.25,0.63],[9.26,10.94,0.63],[11.95,13.64,0.63]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lange-leidsedwarsstraat-47-amsterdam",
  name: "Lange Leidsedwarsstraat 47 (Amsterdam)",
  description: "Lange Leidsedwarsstraat 47 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_0954_Track13_Sphere_00030/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004170?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
