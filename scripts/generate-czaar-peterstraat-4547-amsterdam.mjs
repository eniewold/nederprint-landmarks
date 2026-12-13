// Czaar Peterstraat 45–47 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180728",
  origin: [123685.68,486896.29],
  groundHeight: 43.776,
  groundSamplePoints: [[-5.121,5.144],[-8.023,2.257],[-2.219,8.031],[-5.862,5.888]],
  groundNapM: 0.786,
  parts: [
  {
    vertices: [
      [5.36,-2.074,-0.55],
      [1.926,-5.491,-0.55],
      [2.574,-6.142,-0.55],
      [-1.454,-10.149,-0.55],
      [-9.973,-1.586,-0.55],
      [1.636,9.963,-0.55],
      [10.154,1.397,-0.55],
      [6.158,-2.582,-0.55],
      [5.752,-2.47,-0.55],
      [-9.973,-1.586,14.46],
      [10.154,1.397,14.452],
      [1.636,9.963,14.462],
      [1.926,-5.491,14.452],
      [5.36,-2.074,14.452],
      [6.158,-2.582,14.452],
      [-1.454,-10.149,14.451],
      [2.574,-6.142,14.451],
      [5.752,-2.47,14.452],
    ],
    faces: [
      [1,2,3],
      [0,4,5],
      [0,6,7],
      [7,8,0],
      [4,1,3],
      [6,0,5],
      [4,0,1],
      [5,11,10],
      [10,6,5],
      [0,12,1],
      [12,0,13],
      [14,7,6],
      [6,10,14],
      [4,9,5],
      [11,5,9],
      [15,4,3],
      [4,15,9],
      [1,12,16],
      [16,2,1],
      [2,15,3],
      [15,2,16],
      [13,0,8],
      [8,17,13],
      [7,17,8],
      [17,7,14],
      [15,16,12],
      [11,9,13],
      [14,10,13],
      [13,17,14],
      [15,12,9],
      [11,13,10],
      [12,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.953,-5.464],[5.331,-2.104]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.72,0.516],[3.91,5.62,0.516],[6.63,8.34,0.516],[9.35,11.05,0.516],[12.06,13.77,0.516]],
    depth: 0.41,
    arch: 0,
    crown: 14.41,
    sill: false,
    ledge: 3.24,
    step: 0.83,
  },
  {
    line: [[1.635,9.961],[-9.973,-1.587]],
    margin: 0.44,
    bays: 6,
    entrance: -1,
    storeys: [[0.53,2.72,0.636],[3.91,5.62,0.636],[6.63,8.34,0.636],[9.35,11.06,0.636],[12.07,13.78,0.636]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "czaar-peterstraat-4547-amsterdam",
  name: "Czaar Peterstraat 45–47 (Amsterdam)",
  description: "Czaar Peterstraat 45–47 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003178?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
