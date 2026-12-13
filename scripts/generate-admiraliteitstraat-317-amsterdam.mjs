// Admiraliteitstraat 3–17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170536",
  origin: [123450.11,486860.81],
  groundHeight: 44.706,
  groundSamplePoints: [[-5.391,-5.351],[-7.883,-2.841],[-2.898,-7.862],[-6.136,-6.091]],
  groundNapM: 1.716,
  parts: [
  {
    vertices: [
      [-8.699,-0.108,-0.55],
      [-9.192,0.846,-0.55],
      [-0.549,9.427,-0.55],
      [9.419,-0.616,-0.55],
      [0.548,-9.422,-0.55],
      [0.548,-9.422,12.303],
      [9.419,-0.616,12.266],
      [-9.192,0.846,12.275],
      [-8.699,-0.108,12.278],
      [-0.549,9.427,12.239],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [3,0,2],
      [6,4,3],
      [4,6,5],
      [7,1,0],
      [0,8,7],
      [1,7,9],
      [9,2,1],
      [2,9,3],
      [6,3,9],
      [8,0,4],
      [4,5,8],
      [9,7,8],
      [5,6,8],
      [9,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-9.417,0.621],[0.552,-9.421]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.88,0.646],[4.07,5.9,0.646],[6.91,8.75,0.646],[9.76,11.6,0.646]],
    depth: 0.41,
    arch: 0,
    crown: 12.24,
    sill: false,
    ledge: 3.4,
  },
  {
    line: [[9.423,-0.614],[-0.546,9.428]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.87,0.646],[4.06,5.89,0.646],[6.9,8.73,0.646],[9.74,11.57,0.646]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiraliteitstraat-317-amsterdam",
  name: "Admiraliteitstraat 3–17 (Amsterdam)",
  description: "Admiraliteitstraat 3–17 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_01343/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000001546?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
