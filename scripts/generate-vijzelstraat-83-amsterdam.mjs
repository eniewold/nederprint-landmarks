// Vijzelstraat 83 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175151",
  origin: [121302.47,486297.82],
  groundHeight: 44.617,
  groundSamplePoints: [[-6.397,1.365],[-6.143,2.498],[-6.652,0.231],[-7.422,1.595]],
  groundNapM: 1.627,
  parts: [
  {
    vertices: [
      [-4.57,3.348,-0.55],
      [6.04,0.958,-0.55],
      [5.395,-1.91,-0.55],
      [3.964,-1.587,-0.55],
      [3.589,-3.251,-0.55],
      [-5.589,-1.186,-0.55],
      [-3.093,3.016,-0.55],
      [-4.122,-1.516,-0.55],
      [6.04,0.958,12.802],
      [-3.093,3.016,8.993],
      [-3.093,3.016,12.747],
      [-4.122,-1.516,9.236],
      [-4.122,-1.516,12.87],
      [3.964,-1.587,12.871],
      [5.395,-1.91,12.88],
      [-4.57,3.348,10.823],
      [-5.589,-1.186,11.052],
      [3.589,-3.251,12.916],
    ],
    faces: [
      [3,1,2],
      [3,4,7],
      [7,5,0],
      [1,3,6],
      [6,7,0],
      [7,6,3],
      [9,10,8],
      [1,6,9],
      [9,8,1],
      [10,9,11],
      [11,12,10],
      [13,3,2],
      [2,14,13],
      [1,8,2],
      [14,2,8],
      [15,0,5],
      [5,16,15],
      [11,5,7],
      [5,11,16],
      [3,13,4],
      [17,4,13],
      [11,7,4],
      [11,17,12],
      [17,11,4],
      [0,15,9],
      [9,6,0],
      [8,10,13],
      [13,14,8],
      [12,17,13],
      [12,13,10],
      [16,11,9],
      [9,15,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.571,3.336],[-5.589,-1.198]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.82,0.72],[4.9,6.94,0.58],[7.84,9.89,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.53,
    sill: true,
    ledge: 4.34,
  },
];

await canalBuilding(survey, facades, {
  slug: "vijzelstraat-83-amsterdam",
  name: "Vijzelstraat 83 (Amsterdam)",
  description: "Vijzelstraat 83 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005292?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
