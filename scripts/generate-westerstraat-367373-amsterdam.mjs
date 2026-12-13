// Westerstraat 367–373 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168234",
  origin: [120447.09,487838.41],
  groundHeight: 43.621,
  groundSamplePoints: [[-1.787,5.258],[-4.262,4.421],[0.687,6.096],[-2.124,6.253]],
  groundNapM: 0.631,
  parts: [
  {
    vertices: [
      [6.317,-2.303,-0.55],
      [-3.579,-5.661,-0.55],
      [-6.3,2.293,-0.55],
      [3.598,5.645,-0.55],
      [4.887,1.878,-0.55],
      [-5.009,-1.481,-0.55],
      [4.887,1.878,13.767],
      [3.598,5.645,9.78],
      [-6.3,2.293,9.806],
      [-5.009,-1.481,13.802],
      [-3.579,-5.661,9.653],
      [6.317,-2.303,9.616],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [3,7,4],
      [6,4,7],
      [8,2,5],
      [5,9,8],
      [2,8,7],
      [7,3,2],
      [10,5,1],
      [5,10,9],
      [11,1,0],
      [1,11,10],
      [4,6,11],
      [11,0,4],
      [9,6,7],
      [7,8,9],
      [9,10,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.595,5.655],[-6.304,2.304]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.21,0.509],[4.4,6.51,0.509],[7.52,9.63,0.509]],
    depth: 0.41,
    arch: 0,
    crown: 10.27,
    sill: false,
    ledge: 3.73,
  },
  {
    line: [[-3.583,-5.651],[6.314,-2.293]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,3.15,0.509],[4.34,6.39,0.509],[7.4,9.45,0.509]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "westerstraat-367373-amsterdam",
  name: "Westerstraat 367–373 (Amsterdam)",
  description: "Westerstraat 367–373 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004855?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
