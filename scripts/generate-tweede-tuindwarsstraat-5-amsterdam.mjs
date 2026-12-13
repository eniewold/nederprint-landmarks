// Tweede Tuindwarsstraat 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172671",
  origin: [120591.24,487835.06],
  groundHeight: 43.635,
  groundSamplePoints: [[-5.437,-1.898],[-5.811,-0.862],[-5.064,-2.933],[-6.425,-2.254]],
  groundNapM: 0.645,
  parts: [
  {
    vertices: [
      [4.884,-0.628,-0.55],
      [-3.418,-3.503,-0.55],
      [-4.913,0.639,-0.55],
      [3.442,3.531,-0.55],
      [2.504,3.207,-0.55],
      [4.055,-0.916,-0.55],
      [-4.292,-1.084,-0.55],
      [3.442,3.531,3.258],
      [2.504,3.207,2.86],
      [3.206,1.34,11.761],
      [3.206,1.34,3.004],
      [2.504,3.207,9.388],
      [-4.292,-1.084,11.513],
      [-3.418,-3.503,8.699],
      [4.884,-0.628,3.529],
      [-4.913,0.639,9.333],
      [4.055,-0.916,3.177],
      [4.055,-0.916,9.126],
    ],
    faces: [
      [5,3,0],
      [5,1,6],
      [6,2,4],
      [3,5,4],
      [5,6,4],
      [4,8,3],
      [7,3,8],
      [8,11,10],
      [9,10,11],
      [13,6,1],
      [6,13,12],
      [3,7,0],
      [14,0,7],
      [2,15,8],
      [8,4,2],
      [11,8,15],
      [16,1,5],
      [16,17,13],
      [1,16,13],
      [10,9,17],
      [17,16,10],
      [16,5,0],
      [0,14,16],
      [15,2,6],
      [6,12,15],
      [13,9,12],
      [9,13,17],
      [8,10,7],
      [14,7,10],
      [16,14,10],
      [9,11,12],
      [15,12,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.915,0.632],[-3.42,-3.511]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.47,0.72],[4.55,6.36,0.58],[7.26,9.07,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.71,
    sill: true,
    ledge: 3.99,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-tuindwarsstraat-5-amsterdam",
  name: "Tweede Tuindwarsstraat 5 (Amsterdam)",
  description: "Tweede Tuindwarsstraat 5 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002597?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
