// Marnixstraat 90 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168303",
  origin: [120420.21,488045.57],
  groundHeight: 44.21,
  groundSamplePoints: [[6.265,-2.45],[6.842,-1.017],[5.689,-3.883],[7.24,-2.842]],
  groundNapM: 1.22,
  parts: [
  {
    vertices: [
      [-3.863,4.82,-0.55],
      [6.166,0.92,-0.55],
      [3.859,-4.812,-0.55],
      [-6.165,-0.941,-0.55],
      [-4.803,2.467,-0.55],
      [6.057,0.651,-0.55],
      [4.256,-3.826,-0.55],
      [4.256,-3.826,13.226],
      [6.057,0.651,13.205],
      [6.057,0.651,13.29],
      [5.971,0.688,13.291],
      [-3.863,4.82,13.399],
      [-4.803,2.467,15.887],
      [6.166,0.92,13.005],
      [-6.165,-0.941,12.43],
      [3.859,-4.812,12.225],
      [2.718,-0.526,15.654],
    ],
    faces: [
      [5,0,1],
      [3,6,2],
      [6,3,4],
      [0,5,4],
      [6,4,5],
      [5,8,6],
      [7,6,8],
      [8,9,10],
      [11,0,4],
      [4,12,11],
      [0,11,13],
      [13,1,0],
      [15,3,2],
      [3,15,14],
      [6,7,15],
      [15,2,6],
      [1,13,5],
      [8,5,13],
      [9,8,13],
      [14,4,3],
      [4,14,12],
      [8,10,7],
      [16,7,10],
      [12,16,11],
      [13,11,16],
      [10,9,13],
      [10,13,16],
      [7,16,15],
      [14,15,16],
      [12,14,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.86,-4.812],[6.166,0.92]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.62,0.645],[4.7,6.75,0.58],[7.65,9.7,0.58],[10.6,12.65,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.29,
    sill: true,
    ledge: 4.14,
  },
  {
    line: [[-3.863,4.819],[-6.164,-0.941]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.68,0.647],[4.76,6.85,0.58],[7.75,9.84,0.58],[10.74,12.83,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-90-amsterdam",
  name: "Marnixstraat 90 (Amsterdam)",
  description: "Marnixstraat 90 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track57_Sphere_00077/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
