// Begijnhof 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175637",
  origin: [121168.21,486983.72],
  groundHeight: 43.024,
  groundSamplePoints: [[-5.686,0.777],[-5.802,-0.033],[-5.57,1.588],[-6.725,0.926]],
  groundNapM: 0.034,
  parts: [
  {
    vertices: [
      [-4.579,-0.929,-0.55],
      [-4.121,2.198,-0.55],
      [4.44,1.237,-0.55],
      [3.932,-2.403,-0.55],
      [-4.583,-1.045,-0.55],
      [4.198,-0.496,-0.55],
      [-4.372,0.478,-0.55],
      [-4.372,0.478,9.891],
      [-4.579,-0.929,7.72],
      [-4.121,2.198,7.187],
      [-4.583,-1.045,7.541],
      [3.932,-2.403,6.776],
      [4.44,1.237,6.995],
      [4.198,-0.496,9.719],
    ],
    faces: [
      [0,3,4],
      [1,5,6],
      [5,1,2],
      [6,3,0],
      [3,6,5],
      [8,6,0],
      [6,8,7],
      [9,1,6],
      [6,7,9],
      [10,0,4],
      [0,10,8],
      [11,4,3],
      [4,11,10],
      [1,9,12],
      [12,2,1],
      [2,12,5],
      [13,5,12],
      [5,13,11],
      [11,3,5],
      [9,7,13],
      [13,12,9],
      [11,13,7],
      [11,8,10],
      [8,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.118,2.208],[-4.581,-1.035]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.55,0.72],[3.74,5.19,0.65],[6.2,7.65,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.29,
    sill: false,
    ledge: 3.07,
  },
  {
    line: [[3.934,-2.393],[4.401,1.253]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.6,0.72],[4.79,7.11,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "begijnhof-7-amsterdam",
  name: "Begijnhof 7 (Amsterdam)",
  description: "Begijnhof 7 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002499?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
