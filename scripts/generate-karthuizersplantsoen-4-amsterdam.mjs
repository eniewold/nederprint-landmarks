// Karthuizersplantsoen 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173443",
  origin: [120590.06,488037.02],
  groundHeight: 44.759,
  groundSamplePoints: [[-3.166,-0.661],[-3.356,0.254],[-2.977,-1.575],[-4.195,-0.873]],
  groundNapM: 1.769,
  parts: [
  {
    vertices: [
      [2.229,-1.451,-0.55],
      [-1.466,-2.215,-0.55],
      [-2.223,1.442,-0.55],
      [1.472,2.206,-0.55],
      [-1.466,-2.215,3.905],
      [2.229,-1.451,3.936],
      [1.472,2.206,4.004],
      [-2.223,1.442,3.974],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.229,-1.452],[1.472,2.206]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.27,0.72]],
    depth: 0.41,
    arch: 0,
    crown: 3.91,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.466,-2.216],[2.229,-1.452]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.24,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.472,2.206],[-2.223,1.442]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.3,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.223,1.442],[-1.466,-2.216]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.24,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "karthuizersplantsoen-4-amsterdam",
  name: "Karthuizersplantsoen 4 (Amsterdam)",
  description: "Karthuizersplantsoen 4 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003969?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
