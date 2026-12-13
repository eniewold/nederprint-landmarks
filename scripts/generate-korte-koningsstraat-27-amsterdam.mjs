// Korte Koningsstraat 27 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182095",
  origin: [122062.1,487186.93],
  groundHeight: 44.691,
  groundSamplePoints: [[-6.782,-6.159],[-7.747,-5.212],[-5.817,-7.107],[-7.518,-6.909]],
  groundNapM: 1.701,
  parts: [
  {
    vertices: [
      [1.283,4.608,-0.55],
      [4.315,0.397,-0.55],
      [0.388,-3.344,-0.55],
      [-3.907,-7.092,-0.55],
      [-3.941,-7.001,-0.55],
      [-7.766,-3.301,-0.55],
      [-3.907,-7.092,9.794],
      [0.388,-3.344,9.724],
      [-3.941,-7.001,9.794],
      [-7.766,-3.301,9.847],
      [4.315,0.397,9.66],
      [1.283,4.608,9.701],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [2,5,0],
      [5,2,4],
      [7,3,2],
      [3,7,6],
      [8,4,3],
      [3,6,8],
      [8,5,4],
      [5,8,9],
      [10,2,1],
      [2,10,7],
      [5,9,11],
      [11,0,5],
      [0,11,10],
      [10,1,0],
      [6,7,8],
      [11,9,7],
      [10,11,7],
      [8,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.766,-3.301],[-3.906,-7.091]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.32,0.585],[4.2,6.14,0.585],[7.14,9.08,0.585]],
    depth: 0.41,
    arch: 0,
    crown: 9.76,
    sill: false,
    ledge: 3.56,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-koningsstraat-27-amsterdam",
  name: "Korte Koningsstraat 27 (Amsterdam)",
  description: "Korte Koningsstraat 27 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_01181/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004077?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
