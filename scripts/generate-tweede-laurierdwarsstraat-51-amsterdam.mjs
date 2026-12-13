// Tweede Laurierdwarsstraat 51 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174726",
  origin: [120423.88,487186.88],
  groundHeight: 43.468,
  groundSamplePoints: [[-6.112,-2.492],[-5.601,-3.746],[-6.624,-1.237],[-7.084,-2.888]],
  groundNapM: 0.478,
  parts: [
  {
    vertices: [
      [-5.884,0.514,-0.55],
      [3.834,4.498,-0.55],
      [5.875,-0.589,-0.55],
      [-3.838,-4.505,-0.55],
      [4.828,2.02,-0.55],
      [4.992,-0.945,-0.55],
      [-2.833,-4.099,-0.55],
      [-3.955,1.305,-0.55],
      [3.834,4.498,12.77],
      [-3.955,1.305,9.837],
      [-3.955,1.305,12.659],
      [-5.884,0.514,10.004],
      [-2.833,-4.099,9.98],
      [-2.833,-4.099,12.659],
      [4.343,1.867,12.77],
      [4.343,1.867,6.54],
      [4.828,2.02,6.463],
      [4.828,2.02,12.777],
      [-3.838,-4.505,10.066],
      [4.992,-0.945,6.491],
      [4.992,-0.945,12.77],
      [5.875,-0.589,6.35],
    ],
    faces: [
      [4,2,5],
      [6,3,0],
      [4,7,1],
      [7,4,5],
      [7,6,0],
      [6,7,5],
      [9,10,8],
      [1,7,9],
      [9,8,1],
      [0,11,9],
      [9,7,0],
      [10,9,12],
      [12,13,10],
      [17,15,16],
      [15,17,14],
      [11,0,3],
      [3,18,11],
      [19,6,5],
      [12,20,13],
      [6,19,12],
      [20,12,19],
      [12,3,6],
      [3,12,18],
      [21,5,2],
      [5,21,19],
      [15,14,20],
      [20,19,15],
      [4,16,21],
      [21,2,4],
      [1,8,16],
      [16,4,1],
      [17,16,8],
      [9,11,12],
      [18,12,11],
      [15,19,21],
      [21,16,15],
      [13,20,10],
      [8,10,14],
      [14,17,8],
      [14,10,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.885,0.527],[-3.839,-4.491]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.39,0.586],[4.58,6.58,0.586],[7.59,9.6,0.586]],
    depth: 0.41,
    arch: 0,
    crown: 9.96,
    sill: false,
    ledge: 3.63,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-laurierdwarsstraat-51-amsterdam",
  name: "Tweede Laurierdwarsstraat 51 (Amsterdam)",
  description: "Tweede Laurierdwarsstraat 51 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01362/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002585?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
