// Fokke Simonszstraat 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168487",
  origin: [121237.79,485950.0],
  groundHeight: 43.792,
  groundSamplePoints: [[0.772,4.786],[-0.524,4.994],[2.068,4.579],[0.938,5.823]],
  groundNapM: 0.802,
  parts: [
  {
    vertices: [
      [-2.034,3.882,-0.55],
      [3.151,3.051,-0.55],
      [2.043,-3.856,-0.55],
      [-3.142,-3.025,-0.55],
      [2.995,2.085,-0.55],
      [2.212,-2.801,-0.55],
      [-2.97,-1.954,-0.55],
      [-2.18,2.969,-0.55],
      [3.151,3.051,12.154],
      [-2.034,3.882,12.298],
      [-2.18,2.969,14.532],
      [-2.97,-1.954,14.322],
      [-3.142,-3.025,11.996],
      [-2.97,-1.954,14.701],
      [2.995,2.085,14.519],
      [2.043,-3.856,12.03],
      [2.212,-2.801,14.322],
      [2.212,-2.801,14.686],
    ],
    faces: [
      [7,1,4],
      [5,2,3],
      [1,7,0],
      [6,5,3],
      [6,7,4],
      [5,6,4],
      [0,9,8],
      [8,1,0],
      [9,0,7],
      [7,10,9],
      [12,6,3],
      [6,12,11],
      [11,7,6],
      [11,13,10],
      [7,11,10],
      [1,8,4],
      [14,4,8],
      [12,3,2],
      [2,15,12],
      [5,16,15],
      [15,2,5],
      [17,11,16],
      [11,17,13],
      [4,14,16],
      [16,5,4],
      [17,16,14],
      [9,10,14],
      [14,8,9],
      [15,11,12],
      [11,15,16],
      [10,13,14],
      [17,14,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.15,3.038],[-2.034,3.869]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.18,0.57],[4.37,6.51,0.57],[7.52,9.66,0.57],[10.67,12.81,0.57]],
    depth: 0.41,
    arch: 0,
    crown: 13.45,
    sill: false,
    ledge: 3.7,
  },
  {
    line: [[-3.142,-3.039],[2.042,-3.87]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.08,0.57],[4.27,6.32,0.57],[7.33,9.37,0.57],[10.38,12.43,0.57]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "fokke-simonszstraat-4-amsterdam",
  name: "Fokke Simonszstraat 4 (Amsterdam)",
  description: "Fokke Simonszstraat 4 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00850/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002892?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
