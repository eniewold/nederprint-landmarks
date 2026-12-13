// Nieuwebrugsteeg 21 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177885",
  origin: [121829.15,487677.2],
  groundHeight: 44.571,
  groundSamplePoints: [[-3.977,-2.809],[-3.402,-3.513],[-4.552,-2.106],[-4.79,-3.474]],
  groundNapM: 1.581,
  parts: [
  {
    vertices: [
      [1.916,3.384,-0.55],
      [4.024,0.543,-0.55],
      [-1.325,-3.054,-0.55],
      [-3.789,-0.355,-0.55],
      [-3.315,-0.874,-0.55],
      [2.678,2.358,-0.55],
      [-3.315,-0.874,11.515],
      [-3.315,-0.874,10.095],
      [2.678,2.358,10.055],
      [2.678,2.358,10.291],
      [1.916,3.384,11.931],
      [4.024,0.543,9.967],
      [-3.789,-0.355,12.413],
      [-1.325,-3.054,9.98],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [9,7,8],
      [7,9,6],
      [0,10,8],
      [8,5,0],
      [9,8,10],
      [5,8,11],
      [11,1,5],
      [3,12,10],
      [10,0,3],
      [11,2,1],
      [2,11,13],
      [7,3,4],
      [7,6,12],
      [3,7,12],
      [13,4,2],
      [4,13,7],
      [10,6,9],
      [6,10,12],
      [11,8,13],
      [7,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.081,-0.548],[-1.782,-3.363]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.69,3.75,0.72],[4.67,6.55,0.58],[7.73,9.61,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.97,
    sill: true,
    ledge: 4.1,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwebrugsteeg-21-amsterdam",
  name: "Nieuwebrugsteeg 21 (Amsterdam)",
  description: "Nieuwebrugsteeg 21 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01967/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003868?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
