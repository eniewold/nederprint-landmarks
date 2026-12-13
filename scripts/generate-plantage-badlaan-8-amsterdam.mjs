// Plantage Badlaan 8 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171264",
  origin: [122952.84,486320.95],
  groundHeight: 43.567,
  groundSamplePoints: [[-6.229,3.638],[-6.942,2.431],[-5.516,4.845],[-7.133,4.172]],
  groundNapM: 0.577,
  parts: [
  {
    vertices: [
      [6.472,-0.521,-0.55],
      [3.653,-5.366,-0.55],
      [-6.494,0.538,-0.55],
      [-3.644,5.364,-0.55],
      [4.952,0.364,-0.55],
      [2.074,-4.447,-0.55],
      [0.727,-3.664,-0.55],
      [3.279,1.337,-0.55],
      [-3.644,5.364,14.69],
      [-6.494,0.538,14.754],
      [3.279,1.337,15.076],
      [3.279,1.337,14.755],
      [0.727,-3.664,14.744],
      [0.727,-3.664,15.156],
      [2.074,-4.447,14.689],
      [3.653,-5.366,11.051],
      [6.472,-0.521,11.184],
      [4.952,0.364,14.687],
    ],
    faces: [
      [4,0,1],
      [7,6,2],
      [2,3,7],
      [5,4,1],
      [4,6,7],
      [6,4,5],
      [8,3,2],
      [2,9,8],
      [3,8,7],
      [11,7,8],
      [10,11,8],
      [12,2,6],
      [12,13,9],
      [2,12,9],
      [11,10,12],
      [13,12,10],
      [15,5,1],
      [5,15,14],
      [0,16,15],
      [15,1,0],
      [7,11,17],
      [17,4,7],
      [14,6,5],
      [6,14,12],
      [4,17,16],
      [16,0,4],
      [8,9,10],
      [13,10,9],
      [11,12,17],
      [14,17,12],
      [14,15,16],
      [16,17,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.641,5.365],[-6.492,0.538]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.35,3.87,0.602],[4.86,7.23,0.58],[8.13,10.5,0.58],[11.4,13.77,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.69,
    sill: true,
    ledge: 4.58,
  },
  {
    line: [[3.656,-5.366],[6.475,-0.52]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.24,0.602],[4.32,6.1,0.58],[7.0,8.77,0.58],[9.67,11.45,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "plantage-badlaan-8-amsterdam",
  name: "Plantage Badlaan 8 (Amsterdam)",
  description: "Plantage Badlaan 8 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_01395/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004397?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
