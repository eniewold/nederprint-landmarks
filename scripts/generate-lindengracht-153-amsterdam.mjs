// Lindengracht 153 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173648",
  origin: [120690.21,488082.38],
  groundHeight: 43.745,
  groundSamplePoints: [[-3.92,-0.959],[-4.151,-0.011],[-3.69,-1.906],[-4.941,-1.207]],
  groundNapM: 0.755,
  parts: [
  {
    vertices: [
      [3.08,-1.253,-0.55],
      [-2.148,-2.524,-0.55],
      [-3.068,1.266,-0.55],
      [2.158,2.536,-0.55],
      [-0.284,1.943,-0.55],
      [0.674,-1.838,-0.55],
      [2.158,2.536,6.171],
      [-0.284,1.943,10.483],
      [-2.148,-2.524,5.726],
      [0.674,-1.838,10.451],
      [3.08,-1.253,6.204],
      [-3.068,1.266,5.82],
    ],
    faces: [
      [5,3,0],
      [4,5,1],
      [1,2,4],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,0],
      [10,0,6],
      [8,2,1],
      [2,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,10],
      [9,10,7],
      [9,11,8],
      [11,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.069,1.255],[-2.148,-2.535]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.45,0.72],[4.53,5.92,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 6.56,
    sill: true,
    ledge: 3.97,
  },
  {
    line: [[3.079,-1.265],[2.158,2.525]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.76,0.72],[4.84,6.41,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindengracht-153-amsterdam",
  name: "Lindengracht 153 (Amsterdam)",
  description: "Lindengracht 153 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004184?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
