// Bloemstraat 86 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170216",
  origin: [120490.44,487474.01],
  groundHeight: 43.334,
  groundSamplePoints: [[2.639,-7.145],[1.282,-7.627],[3.997,-6.664],[2.99,-8.135]],
  groundNapM: 0.344,
  parts: [
  {
    vertices: [
      [0.722,5.446,-0.55],
      [4.907,-4.92,-0.55],
      [-0.524,-6.845,-0.55],
      [-4.705,3.509,-0.55],
      [-4.316,3.657,-0.55],
      [-4.183,3.298,-0.55],
      [-0.524,-6.845,11.108],
      [4.907,-4.92,11.061],
      [-4.316,3.657,11.232],
      [-4.705,3.509,11.235],
      [-4.183,3.298,11.228],
      [0.722,5.446,11.188],
    ],
    faces: [
      [5,1,2],
      [5,3,4],
      [1,5,0],
      [3,5,2],
      [7,2,1],
      [2,7,6],
      [3,9,8],
      [8,4,3],
      [6,3,2],
      [3,6,9],
      [4,8,10],
      [10,5,4],
      [5,10,11],
      [11,0,5],
      [0,11,7],
      [7,1,0],
      [9,6,10],
      [10,8,9],
      [7,11,10],
      [7,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.527,-6.836],[4.903,-4.91]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,2.85,0.615],[3.9,5.44,0.615],[6.12,7.66,0.615],[8.9,10.44,0.615]],
    depth: 0.41,
    arch: 0,
    crown: 11.04,
    sill: false,
    ledge: 3.1,
  },
  {
    line: [[0.722,5.446],[-4.183,3.298]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.61,0.58],[3.8,5.36,0.58],[6.37,7.94,0.58],[8.95,10.51,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemstraat-86-amsterdam",
  name: "Bloemstraat 86 (Amsterdam)",
  description: "Bloemstraat 86 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00880/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002959?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
