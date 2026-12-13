// Eerste Bloemdwarsstraat 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169091",
  origin: [120549.43,487503.51],
  groundHeight: 43.454,
  groundSamplePoints: [[8.046,0.24],[8.688,-1.66],[7.404,2.139],[9.041,0.576]],
  groundNapM: 0.464,
  parts: [
  {
    vertices: [
      [8.055,-4.002,-0.55],
      [2.151,-6.174,-0.55],
      [1.215,-3.626,-0.55],
      [1.606,-3.482,-0.55],
      [-0.225,1.494,-0.55],
      [5.486,3.597,-0.55],
      [2.151,-6.174,3.619],
      [8.055,-4.002,3.709],
      [-0.225,1.494,3.649],
      [1.606,-3.482,3.633],
      [5.486,3.597,3.737],
      [1.215,-3.626,3.627],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [6,1,0],
      [0,7,6],
      [9,4,3],
      [4,9,8],
      [4,8,5],
      [10,5,8],
      [5,10,7],
      [7,0,5],
      [2,11,3],
      [9,3,11],
      [6,2,1],
      [2,6,11],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.051,-3.992],[5.483,3.607]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,3.03,0.605]],
    depth: 0.41,
    arch: 0,
    crown: 3.67,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-bloemdwarsstraat-10-amsterdam",
  name: "Eerste Bloemdwarsstraat 10 (Amsterdam)",
  description: "Eerste Bloemdwarsstraat 10 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00863/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002531?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
