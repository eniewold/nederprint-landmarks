// Planciusstraat 59 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173225",
  origin: [120791.41,488817.86],
  groundHeight: 44.414,
  groundSamplePoints: [[-9.092,1.067],[-9.626,-0.157],[-8.559,2.292],[-10.055,1.487]],
  groundNapM: 1.424,
  parts: [
  {
    vertices: [
      [-6.788,2.981,-0.55],
      [5.05,2.371,-0.55],
      [4.805,-2.859,-0.55],
      [2.76,-2.679,-0.55],
      [-8.92,-1.919,-0.55],
      [5.05,2.371,15.281],
      [-6.788,2.981,15.533],
      [-8.92,-1.919,15.551],
      [2.76,-2.679,15.302],
      [4.805,-2.859,15.258],
    ],
    faces: [
      [3,1,2],
      [3,4,0],
      [1,3,0],
      [0,6,5],
      [5,1,0],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [9,3,2],
      [3,9,8],
      [1,5,9],
      [9,2,1],
      [6,7,8],
      [9,5,8],
      [6,8,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.788,2.978],[-8.921,-1.921]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.36,0.579],[4.44,6.37,0.579],[7.27,9.2,0.579],[10.1,12.02,0.579],[12.92,14.85,0.579]],
    depth: 0.41,
    arch: 0.35,
    crown: 15.49,
    sill: true,
    ledge: 3.88,
  },
  {
    line: [[4.805,-2.859],[5.05,2.371]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.2,0.568],[5.28,7.78,0.568],[8.68,11.19,0.568],[12.09,14.59,0.568]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "planciusstraat-59-12173225-amsterdam",
  name: "Planciusstraat 59 (Amsterdam)",
  description: "Planciusstraat 59 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_01063/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004394?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
