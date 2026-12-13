// Lindengracht 161 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173723",
  origin: [120686.53,488097.54],
  groundHeight: 43.607,
  groundSamplePoints: [[-3.926,-0.951],[-4.158,0.001],[-3.695,-1.903],[-4.947,-1.199]],
  groundNapM: 0.617,
  parts: [
  {
    vertices: [
      [-3.076,1.284,-0.55],
      [2.15,2.552,-0.55],
      [3.075,-1.254,-0.55],
      [-2.151,-2.524,-0.55],
      [-0.464,1.917,-0.55],
      [0.499,-1.879,-0.55],
      [3.075,-1.254,6.188],
      [2.15,2.552,6.179],
      [-0.464,1.917,10.63],
      [-3.076,1.284,6.168],
      [-2.151,-2.524,6.045],
      [0.499,-1.879,10.573],
    ],
    faces: [
      [5,1,2],
      [4,3,0],
      [1,5,4],
      [3,4,5],
      [1,7,2],
      [6,2,7],
      [4,8,7],
      [7,1,4],
      [10,0,3],
      [0,10,9],
      [6,5,2],
      [5,6,11],
      [10,3,5],
      [5,11,10],
      [0,9,4],
      [8,4,9],
      [7,8,6],
      [11,6,8],
      [11,9,10],
      [9,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.077,1.271],[-2.152,-2.536]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.67,0.72],[4.75,6.27,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 6.91,
    sill: true,
    ledge: 4.19,
  },
  {
    line: [[3.075,-1.266],[2.15,2.541]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.74,0.72],[4.82,6.38,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.15,2.541],[-3.077,1.271]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.73,0.582],[4.81,6.36,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindengracht-161-amsterdam",
  name: "Lindengracht 161 (Amsterdam)",
  description: "Lindengracht 161 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004184?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
