// Lindengracht 206 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172465",
  origin: [120691.38,488158.19],
  groundHeight: 43.366,
  groundSamplePoints: [[1.811,-8.31],[0.409,-8.66],[3.214,-7.96],[2.066,-9.329]],
  groundNapM: 0.376,
  parts: [
  {
    vertices: [
      [1.939,3.602,-0.55],
      [4.291,-6.288,-0.55],
      [-1.32,-7.689,-0.55],
      [-3.914,3.133,-0.55],
      [-3.584,3.213,-0.55],
      [-3.343,2.072,-0.55],
      [2.312,2.034,-0.55],
      [-3.322,0.667,-0.55],
      [-1.32,-7.689,16.537],
      [4.291,-6.288,16.567],
      [-3.322,0.667,17.013],
      [-3.914,3.133,11.307],
      [-3.584,3.213,11.313],
      [-3.343,2.072,13.933],
      [2.312,2.034,17.041],
      [1.939,3.602,13.418],
    ],
    faces: [
      [7,6,1],
      [1,2,7],
      [5,3,4],
      [6,5,0],
      [3,5,7],
      [6,7,5],
      [8,2,1],
      [1,9,8],
      [8,7,2],
      [7,8,10],
      [11,3,7],
      [7,10,11],
      [3,11,4],
      [12,4,11],
      [4,12,5],
      [13,5,12],
      [6,14,9],
      [9,1,6],
      [5,13,15],
      [15,0,5],
      [0,15,6],
      [14,6,15],
      [8,9,10],
      [14,10,9],
      [12,11,13],
      [14,15,10],
      [10,13,11],
      [13,10,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.321,-7.701],[4.29,-6.3]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.62,0.617],[4.7,6.82,0.58],[7.72,9.85,0.58],[10.75,12.87,0.58],[13.77,15.89,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 16.53,
    sill: true,
    ledge: 4.14,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindengracht-206-amsterdam",
  name: "Lindengracht 206 (Amsterdam)",
  description: "Lindengracht 206 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241121_1354_Track01_Sphere_00665/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004184?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
