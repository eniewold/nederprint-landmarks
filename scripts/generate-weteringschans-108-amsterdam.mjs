// Weteringschans 108 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179102",
  origin: [121516.51,485814.77],
  groundHeight: 44.301,
  groundSamplePoints: [[0.736,8.396],[2.549,8.216],[-1.078,8.577],[0.84,9.441]],
  groundNapM: 1.311,
  parts: [
  {
    vertices: [
      [-3.025,7.416,-0.55],
      [4.229,6.695,-0.55],
      [2.729,-8.225,-0.55],
      [-0.558,-7.893,-0.55],
      [-0.398,-6.307,-0.55],
      [-4.362,-5.908,-0.55],
      [-3.851,-0.81,-0.55],
      [3.422,-1.337,-0.55],
      [-3.025,7.416,13.847],
      [-3.851,-0.81,13.866],
      [3.422,-1.337,14.396],
      [3.422,-1.337,13.883],
      [-3.851,-0.81,14.361],
      [-4.362,-5.908,14.297],
      [-0.398,-6.307,14.315],
      [-0.558,-7.893,14.295],
      [2.729,-8.225,14.309],
      [4.229,6.695,13.865],
    ],
    faces: [
      [7,0,1],
      [4,7,2],
      [2,3,4],
      [4,5,6],
      [0,7,6],
      [7,4,6],
      [8,0,6],
      [6,9,8],
      [9,12,11],
      [10,11,12],
      [9,6,5],
      [9,13,12],
      [13,9,5],
      [15,4,3],
      [4,15,14],
      [15,3,2],
      [2,16,15],
      [0,8,1],
      [17,1,8],
      [13,5,4],
      [4,14,13],
      [11,10,16],
      [2,7,11],
      [11,16,2],
      [1,17,7],
      [11,7,17],
      [14,15,16],
      [12,13,14],
      [16,10,14],
      [12,14,10],
      [8,9,11],
      [11,17,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.229,6.692],[-3.025,7.414]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.78,0.56],[4.86,7.03,0.56],[7.93,10.1,0.56],[11.0,13.17,0.56]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.81,
    sill: true,
    ledge: 4.3,
  },
  {
    line: [[-4.363,-5.91],[-0.399,-6.309]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.93,0.72],[5.01,7.28,0.58],[8.18,10.45,0.58],[11.35,13.63,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "weteringschans-108-amsterdam",
  name: "Weteringschans 108 (Amsterdam)",
  description: "Weteringschans 108 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00615/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004862?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
