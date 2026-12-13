// Stoofsteeg 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012165375",
  origin: [121648.98,487296.87],
  groundHeight: 43.947,
  groundSamplePoints: [[2.033,3.75],[2.887,3.297],[1.18,4.204],[2.526,4.677]],
  groundNapM: 0.957,
  parts: [
  {
    vertices: [
      [-0.306,3.466,-0.55],
      [3.107,1.65,-0.55],
      [0.287,-3.493,-0.55],
      [-3.101,-1.631,-0.55],
      [3.107,1.65,11.222],
      [-0.306,3.466,11.232],
      [0.287,-3.493,11.21],
      [-3.101,-1.631,11.22],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.101,-1.631],[0.286,-3.492]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.08,0.72],[5.16,7.4,0.58],[8.3,10.53,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.17,
    sill: true,
    ledge: 4.6,
  },
  {
    line: [[3.106,1.651],[-0.307,3.466]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.08,0.72],[5.16,7.4,0.58],[8.3,10.54,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "stoofsteeg-7-amsterdam",
  name: "Stoofsteeg 7 (Amsterdam)",
  description: "Stoofsteeg 7 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005053?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
