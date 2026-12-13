// Czaar Peterstraat 41–43 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180729",
  origin: [123674.11,486884.78],
  groundHeight: 43.796,
  groundSamplePoints: [[-5.118,5.148],[-2.237,8.014],[-8.0,2.281],[-5.859,5.892]],
  groundNapM: 0.806,
  parts: [
  {
    vertices: [
      [1.597,9.933,-0.55],
      [10.116,1.368,-0.55],
      [6.08,-2.631,-0.55],
      [5.439,-1.986,-0.55],
      [2.01,-5.398,-0.55],
      [2.66,-6.05,-0.55],
      [-1.409,-10.097,-0.55],
      [-9.928,-1.532,-0.55],
      [10.116,1.368,14.419],
      [1.597,9.933,14.445],
      [2.66,-6.05,14.425],
      [2.01,-5.398,14.427],
      [-1.409,-10.097,14.429],
      [-9.928,-1.532,14.455],
      [6.08,-2.631,14.423],
      [5.439,-1.986,14.424],
    ],
    faces: [
      [3,1,2],
      [4,5,6],
      [4,7,0],
      [1,3,0],
      [7,4,6],
      [0,3,4],
      [0,9,8],
      [8,1,0],
      [4,11,10],
      [10,5,4],
      [10,6,5],
      [6,10,12],
      [7,13,9],
      [9,0,7],
      [12,7,6],
      [7,12,13],
      [8,2,1],
      [2,8,14],
      [15,4,3],
      [4,15,11],
      [14,3,2],
      [3,14,15],
      [12,10,11],
      [9,13,11],
      [14,8,15],
      [12,11,13],
      [9,15,8],
      [9,11,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.038,-5.379],[5.411,-2.024]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.71,0.515],[3.9,5.61,0.515],[6.62,8.32,0.515],[9.33,11.03,0.515],[12.04,13.75,0.515]],
    depth: 0.41,
    arch: 0,
    crown: 14.39,
    sill: false,
    ledge: 3.23,
    step: 0.83,
  },
  {
    line: [[1.597,9.923],[-9.929,-1.542]],
    margin: 0.44,
    bays: 6,
    entrance: -1,
    storeys: [[0.53,2.72,0.633],[3.91,5.61,0.633],[6.62,8.33,0.633],[9.34,11.05,0.633],[12.06,13.77,0.633]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "czaar-peterstraat-4143-amsterdam",
  name: "Czaar Peterstraat 41–43 (Amsterdam)",
  description: "Czaar Peterstraat 41–43 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003178?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
