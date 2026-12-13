// Compagniestraat 10–30 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181504",
  origin: [123439.8,486871.2],
  groundHeight: 44.797,
  groundSamplePoints: [[-5.397,-5.35],[-2.731,-8.035],[-8.063,-2.665],[-6.142,-6.09]],
  groundNapM: 1.807,
  parts: [
  {
    vertices: [
      [-0.897,9.774,-0.55],
      [9.761,-0.963,-0.55],
      [1.004,-9.656,-0.55],
      [0.92,-9.571,-0.55],
      [0.809,-9.689,-0.55],
      [-9.601,0.794,-0.55],
      [-9.485,0.909,-0.55],
      [-9.659,1.084,-0.55],
      [9.761,-0.963,14.902],
      [-0.897,9.774,14.894],
      [-9.659,1.084,14.887],
      [-9.485,0.909,14.888],
      [-9.601,0.794,14.888],
      [1.004,-9.656,14.895],
      [0.92,-9.571,14.895],
      [0.809,-9.689,14.895],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [6,7,0],
      [6,1,3],
      [3,5,6],
      [1,6,0],
      [0,9,1],
      [8,1,9],
      [10,7,6],
      [6,11,10],
      [12,11,5],
      [6,5,11],
      [13,2,1],
      [1,8,13],
      [7,10,0],
      [9,0,10],
      [2,14,3],
      [14,2,13],
      [14,15,3],
      [4,3,15],
      [12,5,4],
      [4,15,12],
      [9,10,11],
      [13,8,14],
      [12,15,14],
      [14,8,11],
      [11,12,14],
      [9,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.894,9.776],[-9.771,0.971]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.81,0.677],[4.0,5.79,0.65],[6.8,8.6,0.65],[9.61,11.4,0.65],[12.41,14.21,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 14.85,
    sill: false,
    ledge: 3.33,
  },
  {
    line: [[-9.771,0.971],[0.893,-9.769]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.81,0.67],[4.0,5.79,0.65],[6.8,8.6,0.65],[9.61,11.4,0.65],[12.41,14.21,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "compagniestraat-1030-amsterdam",
  name: "Compagniestraat 10–30 (Amsterdam)",
  description: "Compagniestraat 10–30 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_01335/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005805?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
