// Suikerbakkerssteeg 8 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179267",
  origin: [121400.48,487627.7],
  groundHeight: 44.022,
  groundSamplePoints: [[-0.48,3.318],[-1.352,3.143],[0.391,3.492],[-0.687,4.347]],
  groundNapM: 1.032,
  parts: [
  {
    vertices: [
      [-1.959,1.63,-0.55],
      [1.528,2.329,-0.55],
      [2.071,-1.319,-0.55],
      [0.166,-1.604,-0.55],
      [0.284,-2.395,-0.55],
      [-1.325,-2.634,-0.55],
      [1.528,2.329,5.114],
      [-1.959,1.63,5.098],
      [-1.325,-2.634,5.059],
      [0.284,-2.395,5.065],
      [0.166,-1.604,5.073],
      [2.071,-1.319,5.081],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,7,1],
      [6,1,7],
      [8,5,4],
      [4,9,8],
      [3,10,9],
      [9,4,3],
      [10,3,2],
      [2,11,10],
      [1,6,11],
      [11,2,1],
      [8,0,5],
      [0,8,7],
      [11,6,10],
      [8,9,10],
      [7,10,6],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.528,2.343],[-1.959,1.645]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.42,0.72]],
    depth: 0.41,
    arch: 0,
    crown: 5.06,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "suikerbakkerssteeg-8-amsterdam",
  name: "Suikerbakkerssteeg 8 (Amsterdam)",
  description: "Suikerbakkerssteeg 8 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005060?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
