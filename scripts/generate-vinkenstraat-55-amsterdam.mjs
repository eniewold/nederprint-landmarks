// Vinkenstraat 55 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167790",
  origin: [120945.84,488363.68],
  groundHeight: 43.847,
  groundSamplePoints: [[-3.286,3.072],[-1.822,4.606],[-4.75,1.538],[-4.046,3.797]],
  groundNapM: 0.857,
  parts: [
  {
    vertices: [
      [0.742,4.174,-0.55],
      [1.198,4.686,-0.55],
      [5.209,0.991,-0.55],
      [5.216,0.903,-0.55],
      [-0.648,-5.194,-0.55],
      [-5.239,-0.916,-0.55],
      [0.072,4.647,-0.55],
      [2.881,3.135,-0.55],
      [4.235,1.888,-0.55],
      [-1.49,-4.408,-0.55],
      [-2.884,-3.11,-0.55],
      [-0.648,-5.194,8.277],
      [5.216,0.903,8.212],
      [0.072,4.647,7.157],
      [-5.239,-0.916,7.057],
      [0.742,4.174,8.2],
      [-2.884,-3.11,11.186],
      [-1.49,-4.408,8.662],
      [5.209,0.991,8.233],
      [4.235,1.888,8.676],
      [2.881,3.135,11.115],
      [1.198,4.686,8.178],
    ],
    faces: [
      [5,6,0],
      [0,1,7],
      [8,2,3],
      [3,4,9],
      [0,10,5],
      [10,0,7],
      [9,8,3],
      [8,9,10],
      [10,7,8],
      [3,12,4],
      [11,4,12],
      [14,6,5],
      [6,14,13],
      [6,13,0],
      [15,0,13],
      [17,10,9],
      [10,17,16],
      [14,5,10],
      [10,16,14],
      [11,9,4],
      [9,11,17],
      [2,18,12],
      [12,3,2],
      [8,19,18],
      [18,2,8],
      [7,20,19],
      [19,8,7],
      [21,1,0],
      [0,15,21],
      [1,21,7],
      [20,7,21],
      [11,12,17],
      [19,17,12],
      [18,19,12],
      [17,19,16],
      [20,16,19],
      [14,16,15],
      [15,13,14],
      [20,21,15],
      [20,15,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.647,-5.205],[5.216,0.891]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,4.47,0.628],[5.55,7.72,0.58]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "vinkenstraat-55-amsterdam",
  name: "Vinkenstraat 55 (Amsterdam)",
  description: "Vinkenstraat 55 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005294?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
