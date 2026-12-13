// Lange Leidsedwarsstraat 168–172 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169632",
  origin: [120853.92,486233.41],
  groundHeight: 44.248,
  groundSamplePoints: [[-6.234,-5.545],[-4.496,-7.529],[-7.973,-3.561],[-7.024,-6.237]],
  groundNapM: 1.258,
  parts: [
  {
    vertices: [
      [-1.742,-8.628,-0.55],
      [-8.697,-0.693,-0.55],
      [1.749,8.623,-0.55],
      [6.929,2.715,-0.55],
      [8.542,0.788,-0.55],
      [8.584,0.826,-0.55],
      [8.622,0.729,-0.55],
      [8.678,0.666,-0.55],
      [-8.697,-0.693,14.326],
      [-1.742,-8.628,14.324],
      [8.678,0.666,14.303],
      [8.622,0.729,14.303],
      [1.749,8.623,14.305],
      [6.929,2.715,14.303],
      [8.584,0.826,14.303],
      [8.542,0.788,14.303],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [4,5,6],
      [4,7,0],
      [3,0,1],
      [7,4,6],
      [9,1,0],
      [1,9,8],
      [6,11,10],
      [10,7,6],
      [1,8,12],
      [12,2,1],
      [10,0,7],
      [0,10,9],
      [2,12,13],
      [13,3,2],
      [14,11,5],
      [6,5,11],
      [4,15,14],
      [14,5,4],
      [13,15,3],
      [4,3,15],
      [11,14,15],
      [9,10,15],
      [12,8,13],
      [15,13,9],
      [11,15,10],
      [8,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.678,0.672],[1.75,8.629]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.69,0.514],[3.88,5.56,0.514],[6.57,8.25,0.514],[9.26,10.94,0.514],[11.95,13.62,0.514]],
    depth: 0.41,
    arch: 0,
    crown: 14.26,
    sill: false,
    ledge: 3.21,
  },
  {
    line: [[-8.696,-0.688],[-1.742,-8.623]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.69,0.611],[3.88,5.57,0.611],[6.58,8.26,0.611],[9.27,10.95,0.611],[11.96,13.64,0.611]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lange-leidsedwarsstraat-168172-amsterdam",
  name: "Lange Leidsedwarsstraat 168–172 (Amsterdam)",
  description: "Lange Leidsedwarsstraat 168–172 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01314/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004170?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
