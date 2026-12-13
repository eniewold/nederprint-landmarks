// Kerkstraat 288 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179213",
  origin: [121399.52,486192.19],
  groundHeight: 44.785,
  groundSamplePoints: [[2.355,5.679],[1.625,6.923],[0.663,7.142],[2.588,6.703]],
  groundNapM: 1.795,
  parts: [
  {
    vertices: [
      [-0.834,5.034,-0.55],
      [3.018,4.157,-0.55],
      [0.992,-4.688,-0.55],
      [-1.465,-4.125,-0.55],
      [-1.673,-5.033,-0.55],
      [-3.065,-4.714,-0.55],
      [-0.758,-4.287,-0.55],
      [1.272,4.554,-0.55],
      [-1.465,-4.125,9.912],
      [-0.758,-4.287,11.112],
      [-3.065,-4.714,7.546],
      [-1.673,-5.033,9.905],
      [0.992,-4.688,7.972],
      [-0.834,5.034,7.625],
      [3.018,4.157,8.061],
      [1.272,4.554,11.192],
    ],
    faces: [
      [7,2,6],
      [3,4,5],
      [3,0,7],
      [2,7,1],
      [0,3,5],
      [7,6,3],
      [8,3,6],
      [6,9,8],
      [10,5,4],
      [4,11,10],
      [3,8,11],
      [11,4,3],
      [12,6,2],
      [6,12,9],
      [10,0,5],
      [0,10,13],
      [7,15,14],
      [14,1,7],
      [1,14,12],
      [12,2,1],
      [0,13,7],
      [15,7,13],
      [15,9,14],
      [12,14,9],
      [8,13,10],
      [10,11,8],
      [8,9,15],
      [13,8,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.018,4.144],[-0.833,5.021]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.14,0.72],[4.22,5.8,0.58],[6.7,8.28,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.92,
    sill: true,
    ledge: 3.66,
    top: {"center":1.97,"width":2.87,"peak":12.78,"eave":8.77,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-288-amsterdam",
  name: "Kerkstraat 288 (Amsterdam)",
  description: "Kerkstraat 288 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01231/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
