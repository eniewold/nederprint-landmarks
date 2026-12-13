// Oude Looiersstraat 86–98 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170056",
  origin: [120467.13,486906.26],
  groundHeight: 43.527,
  groundSamplePoints: [[3.295,-6.285],[0.447,-7.831],[6.143,-4.739],[3.796,-7.208]],
  groundNapM: 0.537,
  parts: [
  {
    vertices: [
      [8.348,-2.019,-0.55],
      [-3.044,-8.203,-0.55],
      [-8.163,1.535,-0.55],
      [-4.207,3.683,-0.55],
      [-4.742,4.701,-0.55],
      [-0.066,7.237,-0.55],
      [0.469,6.22,-0.55],
      [3.228,7.719,-0.55],
      [7.675,-0.74,-0.55],
      [-3.732,-6.894,-0.55],
      [0.469,6.22,11.0],
      [-0.066,7.237,10.996],
      [3.228,7.719,10.994],
      [-4.742,4.701,11.007],
      [-4.207,3.683,11.011],
      [-3.732,-6.894,11.055],
      [-3.732,-6.894,7.696],
      [7.675,-0.74,8.335],
      [7.675,-0.74,11.029],
      [-3.044,-8.203,8.975],
      [8.348,-2.019,9.586],
      [-8.163,1.535,11.02],
    ],
    faces: [
      [9,0,1],
      [9,2,3],
      [6,4,5],
      [6,7,8],
      [0,9,8],
      [4,6,3],
      [3,8,9],
      [8,3,6],
      [5,11,6],
      [10,6,11],
      [6,10,12],
      [12,7,6],
      [13,4,3],
      [3,14,13],
      [4,13,11],
      [11,5,4],
      [15,16,17],
      [17,18,15],
      [19,1,0],
      [0,20,19],
      [2,21,14],
      [14,3,2],
      [16,2,9],
      [16,15,21],
      [2,16,21],
      [16,9,1],
      [1,19,16],
      [8,17,0],
      [20,0,17],
      [7,12,17],
      [17,8,7],
      [18,17,12],
      [16,19,20],
      [20,17,16],
      [21,15,14],
      [11,13,10],
      [18,12,10],
      [18,14,15],
      [14,10,13],
      [14,18,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.045,-8.19],[8.347,-2.007]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.73,0.689],[3.92,5.54,0.65],[6.55,8.18,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.82,
    sill: false,
    ledge: 3.25,
  },
];

await canalBuilding(survey, facades, {
  slug: "oude-looiersstraat-8698-amsterdam",
  name: "Oude Looiersstraat 86–98 (Amsterdam)",
  description: "Oude Looiersstraat 86–98 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track22_Sphere_00035/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004763?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
