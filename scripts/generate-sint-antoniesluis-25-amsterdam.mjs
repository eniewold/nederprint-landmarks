// Sint Antoniesluis 25 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182910",
  origin: [121896.23,487039.23],
  groundHeight: 45.121,
  groundSamplePoints: [[1.688,-4.62],[-0.634,-5.384],[4.009,-3.857],[2.016,-5.618]],
  groundNapM: 2.131,
  parts: [
  {
    vertices: [
      [2.966,4.826,-0.55],
      [5.909,-1.811,-0.55],
      [-3.378,-4.864,-0.55],
      [-3.994,-2.992,-0.55],
      [-5.551,2.074,-0.55],
      [-3.448,2.722,-0.55],
      [4.427,1.531,-0.55],
      [-4.473,-1.431,-0.55],
      [-3.448,2.722,8.045],
      [-5.551,2.074,8.005],
      [2.966,4.826,8.019],
      [-4.473,-1.431,12.307],
      [-3.994,-2.992,10.333],
      [5.909,-1.811,7.822],
      [4.427,1.531,12.226],
      [-3.378,-4.864,7.948],
    ],
    faces: [
      [3,1,2],
      [6,3,7],
      [7,4,5],
      [5,0,6],
      [1,3,6],
      [7,5,6],
      [4,9,5],
      [8,5,9],
      [5,8,10],
      [10,0,5],
      [12,7,3],
      [7,12,11],
      [6,14,13],
      [13,1,6],
      [9,4,7],
      [7,11,9],
      [15,3,2],
      [3,15,12],
      [13,2,1],
      [2,13,15],
      [0,10,6],
      [14,6,10],
      [15,13,14],
      [14,11,12],
      [12,15,14],
      [9,11,8],
      [14,10,11],
      [8,11,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.377,-4.865],[5.909,-1.811]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,4.52,0.577],[5.6,7.8,0.577]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.44,
    sill: true,
    ledge: 5.04,
  },
  {
    line: [[-5.551,2.074],[-3.377,-4.865]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,4.59,0.559],[5.67,7.94,0.559]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "sint-antoniesluis-25-amsterdam",
  name: "Sint Antoniesluis 25 (Amsterdam)",
  description: "Sint Antoniesluis 25 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005502?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
