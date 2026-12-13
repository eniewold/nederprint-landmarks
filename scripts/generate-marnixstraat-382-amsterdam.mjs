// Marnixstraat 382 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174367",
  origin: [120439.57,486518.43],
  groundHeight: 45.129,
  groundSamplePoints: [[9.085,2.325],[8.581,4.07],[9.589,0.58],[10.094,2.617]],
  groundNapM: 2.139,
  parts: [
  {
    vertices: [
      [-8.782,1.507,-0.55],
      [6.78,5.437,-0.55],
      [8.796,-1.541,-0.55],
      [-3.323,-4.65,-0.55],
      [-3.42,-4.314,-0.55],
      [-7.09,-5.256,-0.55],
      [-4.316,-4.543,-0.55],
      [-7.043,1.947,-0.55],
      [-7.043,1.947,2.662],
      [-8.782,1.507,2.657],
      [6.78,5.437,18.041],
      [-7.043,1.947,17.403],
      [-7.09,-5.256,2.586],
      [-4.316,-4.543,2.595],
      [-4.316,-4.543,17.518],
      [-3.42,-4.314,17.56],
      [-3.323,-4.65,17.564],
      [8.796,-1.541,18.123],
    ],
    faces: [
      [7,5,0],
      [4,7,1],
      [4,2,3],
      [5,7,6],
      [2,4,1],
      [6,7,4],
      [0,9,7],
      [8,7,9],
      [8,11,10],
      [1,7,8],
      [8,10,1],
      [12,5,6],
      [6,13,12],
      [11,8,13],
      [13,14,11],
      [15,4,3],
      [3,16,15],
      [16,3,2],
      [2,17,16],
      [12,0,5],
      [0,12,9],
      [13,6,4],
      [13,15,14],
      [15,13,4],
      [1,10,2],
      [17,2,10],
      [13,8,12],
      [9,12,8],
      [15,16,17],
      [11,14,15],
      [17,10,15],
      [11,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.796,-1.539],[6.78,5.44]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.99,0.558],[5.07,7.47,0.558],[8.37,10.77,0.558],[11.67,14.07,0.558],[14.97,17.36,0.558]],
    depth: 0.41,
    arch: 0.35,
    crown: 18.0,
    sill: true,
    ledge: 4.51,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-382-amsterdam",
  name: "Marnixstraat 382 (Amsterdam)",
  description: "Marnixstraat 382 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-31-52_00386/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
