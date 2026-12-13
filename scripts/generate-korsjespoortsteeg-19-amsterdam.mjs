// Korsjespoortsteeg 19 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179037",
  origin: [121211.83,487834.7],
  groundHeight: 43.607,
  groundSamplePoints: [[4.56,5.871],[5.377,5.288],[3.742,6.454],[5.17,6.726]],
  groundNapM: 0.617,
  parts: [
  {
    vertices: [
      [2.143,5.924,-0.55],
      [5.413,3.591,-0.55],
      [-1.772,-5.904,-0.55],
      [-5.474,-3.296,-0.55],
      [-0.736,-4.535,-0.55],
      [-3.719,-4.532,-0.55],
      [-4.55,-2.178,-0.55],
      [2.143,5.924,9.468],
      [-4.55,-2.178,6.961],
      [-4.55,-2.178,9.075],
      [-2.297,-3.57,6.509],
      [-2.297,-3.57,9.08],
      [-3.719,-4.532,7.452],
      [-3.719,-4.532,4.373],
      [-2.297,-3.57,4.283],
      [-1.772,-5.904,4.321],
      [-5.474,-3.296,7.751],
      [5.413,3.591,9.466],
      [-0.736,-4.535,9.083],
      [-0.736,-4.535,4.238],
    ],
    faces: [
      [4,0,1],
      [5,4,2],
      [6,5,3],
      [0,4,6],
      [5,6,4],
      [8,0,6],
      [8,9,7],
      [0,8,7],
      [11,8,10],
      [8,11,9],
      [10,13,14],
      [13,10,12],
      [15,5,2],
      [5,15,13],
      [8,6,3],
      [3,16,8],
      [0,7,17],
      [17,1,0],
      [1,17,19],
      [19,4,1],
      [18,19,17],
      [4,19,2],
      [15,2,19],
      [13,3,5],
      [13,12,16],
      [3,13,16],
      [10,14,19],
      [10,18,11],
      [18,10,19],
      [7,9,11],
      [18,17,11],
      [7,11,17],
      [10,8,12],
      [16,12,8],
      [13,15,14],
      [19,14,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.411,3.606],[2.141,5.938]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.35,0.72],[4.43,6.15,0.58],[7.05,8.78,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.42,
    sill: true,
    ledge: 3.87,
  },
];

await canalBuilding(survey, facades, {
  slug: "korsjespoortsteeg-19-amsterdam",
  name: "Korsjespoortsteeg 19 (Amsterdam)",
  description: "Korsjespoortsteeg 19 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004041?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
