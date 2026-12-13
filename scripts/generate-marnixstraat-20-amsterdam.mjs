// Marnixstraat 20 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172808",
  origin: [120589.84,488470.23],
  groundHeight: 44.215,
  groundSamplePoints: [[4.626,-1.821],[3.562,-4.52],[5.689,0.878],[5.603,-2.206]],
  groundNapM: 1.225,
  parts: [
  {
    vertices: [
      [1.242,-6.726,-0.55],
      [-5.495,-4.071,-0.55],
      [-1.24,6.735,-0.55],
      [5.496,4.072,-0.55],
      [2.274,5.345,-0.55],
      [-1.978,-5.456,-0.55],
      [2.274,5.345,13.659],
      [-1.24,6.735,9.884],
      [5.496,4.072,9.995],
      [-5.495,-4.071,9.895],
      [-1.978,-5.456,13.672],
      [1.242,-6.726,10.01],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [5,1,4],
      [3,5,4],
      [2,7,4],
      [6,4,7],
      [4,6,8],
      [8,3,4],
      [9,1,5],
      [5,10,9],
      [3,8,0],
      [11,0,8],
      [7,2,1],
      [1,9,7],
      [11,5,0],
      [5,11,10],
      [10,6,9],
      [7,9,6],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.243,-6.725],[5.496,4.072]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.81,0.562],[4.61,6.66,0.562],[7.56,9.6,0.562]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.52,
    sill: true,
    ledge: 4.33,
  },
  {
    line: [[-1.239,6.734],[-5.494,-4.071]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,3.75,0.562],[4.83,6.83,0.562],[7.73,9.74,0.562]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-20-amsterdam",
  name: "Marnixstraat 20 (Amsterdam)",
  description: "Marnixstraat 20 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_10-57-50_00371/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
