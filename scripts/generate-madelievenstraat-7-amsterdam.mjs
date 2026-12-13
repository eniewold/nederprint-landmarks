// Madelievenstraat 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174054",
  origin: [120466.2,487785.69],
  groundHeight: 44.155,
  groundSamplePoints: [[6.425,2.262],[6.815,1.137],[6.035,3.387],[7.418,2.606]],
  groundNapM: 1.165,
  parts: [
  {
    vertices: [
      [4.173,4.02,-0.55],
      [4.374,4.059,-0.55],
      [5.933,-0.441,-0.55],
      [-4.007,-4.012,-0.55],
      [-5.698,0.133,-0.55],
      [-5.816,0.091,-0.55],
      [-5.94,0.436,-0.55],
      [4.374,4.059,11.033],
      [4.173,4.02,11.032],
      [5.933,-0.441,11.088],
      [-5.94,0.436,11.021],
      [-5.816,0.091,11.025],
      [-5.698,0.133,11.025],
      [-4.007,-4.012,11.077],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,6],
      [3,0,2],
      [0,4,6],
      [0,8,1],
      [7,1,8],
      [1,7,2],
      [9,2,7],
      [10,6,5],
      [5,11,10],
      [11,5,4],
      [4,12,11],
      [6,10,0],
      [8,0,10],
      [12,4,3],
      [3,13,12],
      [13,3,2],
      [2,9,13],
      [10,11,12],
      [7,8,9],
      [13,9,8],
      [10,12,8],
      [12,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.944,0.447],[-4.304,-4.107]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.57,0.525],[3.76,5.28,0.525],[6.29,7.82,0.525],[8.83,10.35,0.525]],
    depth: 0.41,
    arch: 0,
    crown: 10.99,
    sill: false,
    ledge: 3.09,
  },
  {
    line: [[5.93,-0.43],[4.37,4.07]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.57,0.516],[3.76,5.29,0.516],[6.3,7.83,0.516],[8.84,10.36,0.516]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "madelievenstraat-7-amsterdam",
  name: "Madelievenstraat 7 (Amsterdam)",
  description: "Madelievenstraat 7 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004238?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
