// Blankenstraat 390 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247356",
  origin: [123991.79,487064.73],
  groundHeight: 44.099,
  groundSamplePoints: [[-6.107,6.25],[-6.869,5.497],[-5.345,7.002],[-6.844,6.997]],
  groundNapM: 1.109,
  parts: [
  {
    vertices: [
      [-6.681,3.786,-0.55],
      [-3.633,6.795,-0.55],
      [6.266,-3.227,-0.55],
      [4.899,-4.573,-0.55],
      [5.74,-5.429,-0.55],
      [4.054,-7.084,-0.55],
      [1.333,-4.329,-0.55],
      [4.373,-1.31,-0.55],
      [-6.681,3.786,8.886],
      [1.333,-4.329,3.091],
      [1.333,-4.329,8.953],
      [4.373,-1.31,3.203],
      [4.373,-1.31,9.38],
      [4.054,-7.084,3.281],
      [5.74,-5.429,3.343],
      [4.899,-4.573,3.285],
      [-3.633,6.795,9.313],
      [6.266,-3.227,3.335],
    ],
    faces: [
      [7,0,1],
      [3,7,2],
      [3,4,5],
      [0,7,6],
      [6,7,3],
      [6,3,5],
      [9,0,6],
      [9,10,8],
      [0,9,8],
      [10,9,11],
      [11,12,10],
      [13,5,4],
      [4,14,13],
      [3,15,4],
      [14,4,15],
      [0,8,1],
      [16,1,8],
      [1,16,11],
      [11,7,1],
      [12,11,16],
      [15,3,2],
      [2,17,15],
      [7,11,2],
      [17,2,11],
      [9,6,5],
      [5,13,9],
      [8,10,12],
      [12,16,8],
      [17,11,15],
      [13,14,15],
      [9,15,11],
      [9,13,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.634,6.794],[-6.682,3.784]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.77,0.72],[3.96,5.62,0.65],[6.63,8.3,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.94,
    sill: false,
    ledge: 3.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "blankenstraat-390-12247356-amsterdam",
  name: "Blankenstraat 390 (Amsterdam)",
  description: "Blankenstraat 390 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002951?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
