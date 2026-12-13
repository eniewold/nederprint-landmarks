// Westerstraat 135 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174512",
  origin: [120657.35,487912.42],
  groundHeight: 43.559,
  groundSamplePoints: [[-4.02,-1.291],[-3.742,-2.106],[-4.298,-0.477],[-5.013,-1.63]],
  groundNapM: 0.569,
  parts: [
  {
    vertices: [
      [3.252,-0.925,-0.55],
      [-2.185,-2.472,-0.55],
      [-3.298,0.786,-0.55],
      [2.075,2.62,-0.55],
      [-2.185,-2.472,5.259],
      [3.252,-0.925,5.225],
      [2.075,2.62,5.181],
      [-3.298,0.786,5.218],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.298,0.774],[-2.186,-2.485]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.55,0.72]],
    depth: 0.41,
    arch: 0,
    crown: 5.19,
    sill: true,
    ledge: null,
  },
  {
    line: [[-2.186,-2.485],[3.251,-0.937]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.55,0.606]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "westerstraat-135-amsterdam",
  name: "Westerstraat 135 (Amsterdam)",
  description: "Westerstraat 135 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004855?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
