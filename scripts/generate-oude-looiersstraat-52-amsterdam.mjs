// Oude Looiersstraat 52 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170008",
  origin: [120500.37,486933.73],
  groundHeight: 43.476,
  groundSamplePoints: [[-3.16,-1.637],[-2.049,-3.722],[-4.271,0.448],[-4.087,-2.13]],
  groundNapM: 0.486,
  parts: [
  {
    vertices: [
      [4.241,-3.219,-0.55],
      [0.254,-5.183,-0.55],
      [-4.189,3.155,-0.55],
      [-0.37,5.236,-0.55],
      [-2.191,4.245,-0.55],
      [2.431,-4.111,-0.55],
      [-0.37,5.236,8.49],
      [-2.191,4.245,11.794],
      [0.254,-5.183,7.899],
      [2.431,-4.111,11.841],
      [4.241,-3.219,8.628],
      [-4.189,3.155,8.094],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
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
    line: [[-4.19,3.168],[0.253,-5.172]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,4.67,0.561],[5.75,8.12,0.561]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.76,
    sill: true,
    ledge: 5.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "oude-looiersstraat-52-amsterdam",
  name: "Oude Looiersstraat 52 (Amsterdam)",
  description: "Oude Looiersstraat 52 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004763?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
