// Planciusstraat 53 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173325",
  origin: [120795.43,488832.15],
  groundHeight: 44.335,
  groundSamplePoints: [[-7.066,0.918],[-6.545,2.159],[-7.587,-0.324],[-8.034,1.324]],
  groundNapM: 1.345,
  parts: [
  {
    vertices: [
      [-4.777,2.881,-0.55],
      [6.601,2.101,-0.55],
      [6.463,-0.364,-0.55],
      [5.22,-0.288,-0.55],
      [5.065,-2.893,-0.55],
      [-6.863,-2.085,-0.55],
      [5.518,2.176,-0.55],
      [5.207,-0.51,-0.55],
      [-5.803,0.438,-0.55],
      [5.065,-2.893,14.276],
      [5.207,-0.51,18.295],
      [5.22,-0.288,13.154],
      [5.22,-0.288,17.944],
      [-5.803,0.438,18.317],
      [-6.863,-2.085,13.931],
      [-4.777,2.881,14.327],
      [6.463,-0.364,12.914],
      [5.518,2.176,14.021],
      [5.518,2.176,13.282],
      [6.601,2.101,13.071],
    ],
    faces: [
      [6,2,3],
      [8,7,4],
      [4,5,8],
      [3,0,6],
      [2,6,1],
      [0,7,8],
      [7,0,3],
      [7,10,9],
      [9,4,7],
      [11,12,10],
      [7,3,11],
      [11,10,7],
      [14,8,5],
      [8,14,13],
      [14,5,4],
      [4,9,14],
      [15,0,8],
      [8,13,15],
      [16,3,2],
      [3,16,11],
      [0,15,18],
      [18,6,0],
      [17,18,15],
      [18,17,11],
      [12,11,17],
      [6,18,19],
      [19,1,6],
      [1,19,16],
      [16,2,1],
      [13,9,10],
      [9,13,14],
      [13,10,12],
      [17,15,12],
      [13,12,15],
      [18,11,16],
      [16,19,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.779,2.878],[-6.864,-2.088]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.9,0.583],[4.09,5.98,0.583],[6.99,8.88,0.583],[9.89,11.78,0.583],[12.79,14.68,0.583]],
    depth: 0.41,
    arch: 0,
    crown: 15.32,
    sill: false,
    ledge: 3.42,
    top: {"center":2.69,"width":4.31,"peak":18.08,"eave":15.17,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "planciusstraat-53-amsterdam",
  name: "Planciusstraat 53 (Amsterdam)",
  description: "Planciusstraat 53 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_01066/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004394?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
