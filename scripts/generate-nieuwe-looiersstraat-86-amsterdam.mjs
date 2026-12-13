// Nieuwe Looiersstraat 86 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178257",
  origin: [121380.32,485963.05],
  groundHeight: 43.865,
  groundSamplePoints: [[1.306,6.424],[2.41,6.206],[0.202,6.642],[1.51,7.454]],
  groundNapM: 0.875,
  parts: [
  {
    vertices: [
      [-1.163,5.55,-0.55],
      [3.252,4.678,-0.55],
      [1.499,-4.795,-0.55],
      [-1.344,-4.268,-0.55],
      [-1.688,-6.125,-0.55],
      [-3.269,-5.832,-0.55],
      [-2.64,-2.432,-0.55],
      [2.012,-2.024,-0.55],
      [-1.163,5.55,9.972],
      [-2.64,-2.432,3.69],
      [-2.64,-2.432,9.714],
      [2.012,-2.024,4.022],
      [2.012,-2.024,9.856],
      [-3.269,-5.832,3.22],
      [-1.688,-6.125,3.278],
      [-1.344,-4.268,3.534],
      [3.252,4.678,10.073],
      [1.499,-4.795,3.638],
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
      [3,15,14],
      [14,4,3],
      [0,8,1],
      [16,1,8],
      [1,16,11],
      [11,7,1],
      [12,11,16],
      [15,3,2],
      [2,17,15],
      [7,11,17],
      [17,2,7],
      [13,6,5],
      [6,13,9],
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
    line: [[3.252,4.664],[-1.163,5.536]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.57,0.72],[4.65,6.53,0.58],[7.43,9.3,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.94,
    sill: true,
    ledge: 4.09,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-looiersstraat-86-amsterdam",
  name: "Nieuwe Looiersstraat 86 (Amsterdam)",
  description: "Nieuwe Looiersstraat 86 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00895/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003914?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
