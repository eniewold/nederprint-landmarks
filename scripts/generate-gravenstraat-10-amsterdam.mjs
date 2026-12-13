// Gravenstraat 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175456",
  origin: [121318.69,487505.25],
  groundHeight: 44.733,
  groundSamplePoints: [[1.932,-12.218],[2.922,-12.045],[3.912,-11.873],[2.113,-13.253]],
  groundNapM: 1.743,
  parts: [
  {
    vertices: [
      [3.382,-10.61,-0.55],
      [0.711,-11.076,-0.55],
      [-4.631,10.166,-0.55],
      [-0.743,11.142,-0.55],
      [4.672,-10.383,-0.55],
      [4.388,-10.432,-0.55],
      [4.36,-10.265,-0.55],
      [3.354,-10.44,-0.55],
      [0.839,4.856,-0.55],
      [-3.447,5.459,-0.55],
      [0.711,-11.076,15.455],
      [3.382,-10.61,15.483],
      [3.354,-10.44,15.484],
      [-3.447,5.459,15.562],
      [-3.447,5.459,4.344],
      [-4.631,10.166,4.393],
      [-0.743,11.142,4.367],
      [4.672,-10.383,15.497],
      [0.839,4.856,4.302],
      [0.839,4.856,15.595],
      [4.36,-10.265,15.495],
      [4.388,-10.432,15.494],
    ],
    faces: [
      [4,5,6],
      [7,0,1],
      [9,2,3],
      [6,8,4],
      [8,1,9],
      [8,9,3],
      [1,8,7],
      [7,8,6],
      [10,1,0],
      [0,11,10],
      [7,12,11],
      [11,0,7],
      [14,9,1],
      [14,10,13],
      [10,14,1],
      [14,2,9],
      [2,14,15],
      [2,15,16],
      [16,3,2],
      [18,19,17],
      [4,8,18],
      [18,17,4],
      [12,7,6],
      [6,20,12],
      [21,6,5],
      [6,21,20],
      [14,13,19],
      [19,18,14],
      [3,16,18],
      [18,8,3],
      [21,5,4],
      [4,17,21],
      [15,14,16],
      [18,16,14],
      [10,11,12],
      [19,13,10],
      [20,21,17],
      [19,10,12],
      [20,17,19],
      [19,12,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.71,-11.061],[4.67,-10.37]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.34,0.72],[4.42,6.34,0.58],[7.24,9.16,0.58],[10.06,11.97,0.58],[12.87,14.79,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 15.43,
    sill: true,
    ledge: 3.86,
  },
];

await canalBuilding(survey, facades, {
  slug: "gravenstraat-10-amsterdam",
  name: "Gravenstraat 10 (Amsterdam)",
  description: "Gravenstraat 10 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003742?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
