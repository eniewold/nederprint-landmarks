// Amstel 88–90 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178952",
  origin: [121590.65,486658.24],
  groundHeight: 43.518,
  groundSamplePoints: [[4.203,0.366],[3.872,3.925],[4.535,-3.193],[5.249,0.464]],
  groundNapM: 0.528,
  parts: [
  {
    vertices: [
      [3.523,-6.872,-0.55],
      [-2.153,-7.45,-0.55],
      [-3.554,6.941,-0.55],
      [2.196,7.364,-0.55],
      [-0.387,7.174,-0.55],
      [0.784,-7.151,-0.55],
      [2.196,7.364,10.065],
      [-0.387,7.174,14.019],
      [3.523,-6.872,9.773],
      [-3.554,6.941,9.182],
      [-2.153,-7.45,9.478],
      [0.784,-7.151,13.973],
    ],
    faces: [
      [1,2,4],
      [4,3,0],
      [4,5,1],
      [5,4,0],
      [4,7,6],
      [6,3,4],
      [3,6,8],
      [8,0,3],
      [9,2,1],
      [1,10,9],
      [2,9,4],
      [7,4,9],
      [10,1,5],
      [5,11,10],
      [8,5,0],
      [5,8,11],
      [11,7,9],
      [9,10,11],
      [6,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.522,-6.877],[2.196,7.359]],
    margin: 0.44,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,3.84,0.58],[4.92,6.99,0.58],[7.89,9.95,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.59,
    sill: true,
    ledge: 4.36,
  },
];

await canalBuilding(survey, facades, {
  slug: "amstel-8890-amsterdam",
  name: "Amstel 88–90 (Amsterdam)",
  description: "Amstel 88–90 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 6 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002701?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
