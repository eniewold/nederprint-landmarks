// Czaar Peterstraat 29–31 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180748",
  origin: [123639.33,486869.07],
  groundHeight: 43.742,
  groundSamplePoints: [[-4.207,4.222],[-6.409,2.034],[-2.005,6.409],[-4.947,4.967]],
  groundNapM: 0.752,
  parts: [
  {
    vertices: [
      [7.653,1.103,-0.55],
      [-1.141,-7.632,-0.55],
      [-7.659,-1.102,-0.55],
      [1.15,7.648,-0.55],
      [-1.315,5.2,-0.55],
      [4.469,-2.06,-0.55],
      [1.15,7.648,4.745],
      [-1.315,5.2,4.73],
      [7.653,1.103,4.705],
      [-1.315,5.2,13.12],
      [-7.659,-1.102,13.152],
      [4.469,-2.06,13.119],
      [4.469,-2.06,4.687],
      [-1.141,-7.632,13.148],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [4,7,3],
      [6,3,7],
      [3,6,8],
      [8,0,3],
      [2,10,7],
      [7,4,2],
      [9,7,10],
      [7,9,11],
      [11,12,7],
      [13,2,1],
      [2,13,10],
      [12,1,5],
      [12,11,13],
      [1,12,13],
      [12,5,0],
      [0,8,12],
      [9,10,11],
      [13,11,10],
      [6,7,8],
      [12,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.66,-1.111],[-1.141,-7.641]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.09,0.662],[4.28,6.34,0.65],[7.35,9.4,0.65],[10.41,12.47,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 13.11,
    sill: false,
    ledge: 3.61,
  },
  {
    line: [[1.149,7.639],[-7.66,-1.111]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,4.06,0.674]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[7.653,1.093],[1.149,7.639]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,4.03,0.662]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "czaar-peterstraat-2931-amsterdam",
  name: "Czaar Peterstraat 29–31 (Amsterdam)",
  description: "Czaar Peterstraat 29–31 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241204_1003_Track25_Sphere_00038/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003178?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
