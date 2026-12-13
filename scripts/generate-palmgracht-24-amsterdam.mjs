// Palmgracht 24 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176797",
  origin: [120730.85,488398.42],
  groundHeight: 43.538,
  groundSamplePoints: [[-3.496,-0.773],[-3.768,0.46],[-3.224,-2.006],[-4.521,-0.999]],
  groundNapM: 0.548,
  parts: [
  {
    vertices: [
      [2.716,-1.986,-0.55],
      [-1.633,-2.945,-0.55],
      [-2.72,1.988,-0.55],
      [1.629,2.945,-0.55],
      [-0.712,2.43,-0.55],
      [0.348,-2.507,-0.55],
      [1.629,2.945,6.255],
      [-0.712,2.43,10.303],
      [2.716,-1.986,6.301],
      [-2.72,1.988,6.369],
      [-1.633,-2.945,6.513],
      [0.348,-2.507,10.395],
    ],
    faces: [
      [5,2,4],
      [4,3,0],
      [2,5,1],
      [4,0,5],
      [4,7,6],
      [6,3,4],
      [3,6,0],
      [8,0,6],
      [9,2,1],
      [1,10,9],
      [10,1,5],
      [5,11,10],
      [8,5,0],
      [5,8,11],
      [2,9,4],
      [7,4,9],
      [6,7,8],
      [11,8,7],
      [11,9,10],
      [9,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.721,1.984],[-1.634,-2.948]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.96,0.549],[5.04,6.73,0.549]],
    depth: 0.41,
    arch: 0.35,
    crown: 7.37,
    sill: true,
    ledge: 4.48,
  },
];

await canalBuilding(survey, facades, {
  slug: "palmgracht-24-amsterdam",
  name: "Palmgracht 24 (Amsterdam)",
  description: "Palmgracht 24 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004798?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
