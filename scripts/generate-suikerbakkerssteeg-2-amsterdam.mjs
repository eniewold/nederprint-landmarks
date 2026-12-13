// Suikerbakkerssteeg 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179235",
  origin: [121386.04,487624.5],
  groundHeight: 43.649,
  groundSamplePoints: [[-0.282,4.418],[1.133,4.577],[-1.696,4.259],[-0.399,5.461]],
  groundNapM: 0.659,
  parts: [
  {
    vertices: [
      [-2.959,2.745,-0.55],
      [2.699,3.381,-0.55],
      [3.158,-0.738,-0.55],
      [1.893,-0.88,-0.55],
      [2.054,-3.248,-0.55],
      [-2.291,-3.736,-0.55],
      [-2.324,-3.41,-0.55],
      [-2.335,-3.182,-0.55],
      [2.699,3.381,8.212],
      [-2.959,2.745,8.169],
      [1.893,-0.88,8.188],
      [3.158,-0.738,8.197],
      [2.054,-3.248,8.178],
      [-2.335,-3.182,8.148],
      [-2.324,-3.41,8.147],
      [-2.291,-3.736,8.145],
    ],
    faces: [
      [3,1,2],
      [6,4,5],
      [4,6,7],
      [1,3,0],
      [4,7,3],
      [7,0,3],
      [0,9,1],
      [8,1,9],
      [10,3,2],
      [2,11,10],
      [1,8,11],
      [11,2,1],
      [3,10,12],
      [12,4,3],
      [13,0,7],
      [0,13,9],
      [14,7,6],
      [7,14,13],
      [15,6,5],
      [6,15,14],
      [15,5,4],
      [4,12,15],
      [10,13,12],
      [8,9,10],
      [10,11,8],
      [15,12,14],
      [13,10,9],
      [14,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.698,3.394],[-2.96,2.759]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.36,0.609],[5.44,7.5,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.14,
    sill: true,
    ledge: 4.88,
  },
  {
    line: [[-2.96,2.759],[-2.291,-3.721]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.35,0.666],[5.43,7.47,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "suikerbakkerssteeg-2-amsterdam",
  name: "Suikerbakkerssteeg 2 (Amsterdam)",
  description: "Suikerbakkerssteeg 2 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005060?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
