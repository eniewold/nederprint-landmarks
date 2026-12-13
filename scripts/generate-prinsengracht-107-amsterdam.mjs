// Prinsengracht 107 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177325",
  origin: [120982.06,487961.84],
  groundHeight: 43.95,
  groundSamplePoints: [[-3.642,2.055],[-2.769,3.602],[-4.515,0.507],[-4.556,2.571]],
  groundNapM: 0.96,
  parts: [
  {
    vertices: [
      [-0.721,4.499,-0.55],
      [4.209,1.724,-0.55],
      [0.722,-4.471,-0.55],
      [-4.213,-1.693,-0.55],
      [1.583,3.202,-0.55],
      [-1.903,-2.993,-0.55],
      [4.209,1.724,8.11],
      [1.583,3.202,12.127],
      [-0.721,4.499,8.52],
      [-4.213,-1.693,8.512],
      [-1.903,-2.993,12.128],
      [0.722,-4.471,8.112],
    ],
    faces: [
      [5,1,2],
      [5,3,0],
      [1,5,4],
      [4,5,0],
      [4,7,6],
      [6,1,4],
      [9,0,3],
      [0,9,8],
      [9,3,5],
      [5,10,9],
      [1,6,2],
      [11,2,6],
      [11,5,2],
      [5,11,10],
      [0,8,4],
      [7,4,8],
      [6,7,10],
      [10,11,6],
      [7,8,9],
      [9,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.72,4.487],[-4.212,-1.704]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.26,0.547],[4.34,6.0,0.547],[6.9,8.56,0.547]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.2,
    sill: true,
    ledge: 3.78,
  },
  {
    line: [[4.209,1.713],[-0.72,4.487]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.26,0.606],[4.34,6.0,0.58],[6.9,8.55,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-107-amsterdam",
  name: "Prinsengracht 107 (Amsterdam)",
  description: "Prinsengracht 107 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004580?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
