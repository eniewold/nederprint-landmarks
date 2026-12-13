// Teerketelsteeg 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175254",
  origin: [121341.85,487801.45],
  groundHeight: 43.609,
  groundSamplePoints: [[3.184,-6.346],[2.182,-7.358],[4.187,-5.333],[3.93,-7.085]],
  groundNapM: 0.619,
  parts: [
  {
    vertices: [
      [-4.518,4.618,-0.55],
      [0.405,6.347,-0.55],
      [4.232,-3.387,-0.55],
      [0.222,-7.437,-0.55],
      [0.405,6.347,11.008],
      [-4.518,4.618,10.809],
      [4.232,-3.387,10.601],
      [0.222,-7.437,10.305],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.22,-7.421],[4.23,-3.371]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.23,0.61],[4.42,6.55,0.61],[7.56,9.69,0.61]],
    depth: 0.41,
    arch: 0,
    crown: 10.33,
    sill: false,
    ledge: 3.75,
  },
];

await canalBuilding(survey, facades, {
  slug: "teerketelsteeg-10-amsterdam",
  name: "Teerketelsteeg 10 (Amsterdam)",
  description: "Teerketelsteeg 10 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/22/TMX7316010203-002537/pano_0001_001173/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005078?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
