// Binnen Oranjestraat 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177652",
  origin: [120959.83,488378.77],
  groundHeight: 44.177,
  groundSamplePoints: [[-3.471,3.305],[-2.773,4.046],[-4.169,2.565],[-4.235,4.025]],
  groundNapM: 1.187,
  parts: [
  {
    vertices: [
      [1.038,-3.816,-0.55],
      [-3.885,0.908,-0.55],
      [-3.803,0.981,-0.55],
      [-3.738,0.921,-0.55],
      [-1.092,3.87,-0.55],
      [3.857,-0.877,-0.55],
      [0.136,2.693,-0.55],
      [2.851,0.087,-0.55],
      [0.017,-2.837,-0.55],
      [-2.363,-0.552,-0.55],
      [-3.738,0.921,8.43],
      [-3.803,0.981,8.283],
      [-1.092,3.87,8.672],
      [-3.885,0.908,8.255],
      [-2.363,-0.552,11.714],
      [0.017,-2.837,11.715],
      [1.038,-3.816,9.052],
      [3.857,-0.877,8.84],
      [2.851,0.087,11.463],
      [0.136,2.693,11.462],
    ],
    faces: [
      [9,6,7],
      [7,5,0],
      [7,8,9],
      [3,1,2],
      [6,3,4],
      [8,7,0],
      [1,3,9],
      [6,9,3],
      [2,11,3],
      [10,3,11],
      [10,4,3],
      [4,10,12],
      [1,13,2],
      [11,2,13],
      [13,1,9],
      [9,14,13],
      [16,8,0],
      [8,16,15],
      [5,17,0],
      [16,0,17],
      [7,18,17],
      [17,5,7],
      [14,9,8],
      [8,15,14],
      [4,12,6],
      [19,6,12],
      [6,19,7],
      [18,7,19],
      [15,16,17],
      [17,18,15],
      [19,12,10],
      [10,11,13],
      [14,19,10],
      [10,13,14],
      [14,15,18],
      [18,19,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.092,3.86],[-3.885,0.898]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.53,0.72],[4.11,5.77,0.58],[6.78,8.44,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.19,
    sill: true,
    ledge: 3.77,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-oranjestraat-7-amsterdam",
  name: "Binnen Oranjestraat 7 (Amsterdam)",
  description: "Binnen Oranjestraat 7 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_02375/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002942?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
