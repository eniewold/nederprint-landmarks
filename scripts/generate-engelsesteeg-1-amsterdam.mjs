// Engelsesteeg 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180366",
  origin: [121498.21,487918.05],
  groundHeight: 43.569,
  groundSamplePoints: [[4.328,1.698],[5.087,-0.795],[3.569,4.19],[5.332,2.003]],
  groundNapM: 0.579,
  parts: [
  {
    vertices: [
      [-0.332,-2.414,-0.55],
      [-1.229,2.555,-0.55],
      [-2.716,2.212,-0.55],
      [-3.3,5.413,-0.55],
      [1.519,6.285,-0.55],
      [4.554,-3.686,-0.55],
      [-5.565,-5.519,-0.55],
      [-5.951,-3.416,-0.55],
      [-1.229,2.555,3.956],
      [-0.332,-2.414,3.927],
      [-2.716,2.212,3.947],
      [-3.3,5.413,3.966],
      [1.519,6.285,3.996],
      [4.554,-3.686,3.942],
      [-5.951,-3.416,3.892],
      [-5.565,-5.519,3.879],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [0,6,7],
      [4,1,3],
      [6,0,5],
      [0,1,5],
      [9,1,0],
      [1,9,8],
      [10,2,1],
      [1,8,10],
      [10,3,2],
      [3,10,11],
      [3,11,4],
      [12,4,11],
      [4,12,13],
      [13,5,4],
      [7,14,0],
      [9,0,14],
      [15,7,6],
      [7,15,14],
      [15,6,5],
      [5,13,15],
      [9,14,15],
      [11,10,8],
      [13,12,8],
      [9,15,13],
      [11,8,12],
      [8,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.333,-2.409],[-5.951,-3.41]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.22,0.61]],
    depth: 0.41,
    arch: 0,
    crown: 3.86,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.229,2.56],[-0.333,-2.409]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.26,0.549]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.519,6.29],[-3.3,5.419]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.29,0.532]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "engelsesteeg-1-amsterdam",
  name: "Engelsesteeg 1 (Amsterdam)",
  description: "Engelsesteeg 1 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002839?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
