// Kerkstraat 413 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178092",
  origin: [121811.51,486262.62],
  groundHeight: 44.472,
  groundSamplePoints: [[2.496,-8.307],[1.612,-8.592],[3.38,-8.023],[2.817,-9.307]],
  groundNapM: 1.482,
  parts: [
  {
    vertices: [
      [3.85,-6.453,-0.55],
      [0.315,-7.591,-0.55],
      [-3.551,5.342,-0.55],
      [-2.314,5.713,-0.55],
      [-2.866,7.519,-0.55],
      [-0.68,8.223,-0.55],
      [0.27,5.146,-0.55],
      [-3.34,4.634,-0.55],
      [0.315,-7.591,16.429],
      [3.85,-6.453,16.232],
      [-2.866,7.519,13.475],
      [-2.314,5.713,13.492],
      [-0.68,8.223,13.524],
      [0.27,5.146,13.552],
      [-3.551,5.342,13.464],
      [-3.34,4.634,13.471],
      [-3.34,4.634,16.609],
      [0.27,5.146,16.409],
      [-1.593,4.165,13.512],
      [-1.593,4.165,16.514],
      [-1.655,4.923,13.509],
      [-1.655,4.923,16.516],
    ],
    faces: [
      [3,4,5],
      [1,6,0],
      [6,1,7],
      [7,2,3],
      [6,3,5],
      [6,7,3],
      [9,1,0],
      [1,9,8],
      [10,4,3],
      [3,11,10],
      [4,10,5],
      [12,5,10],
      [5,12,6],
      [13,6,12],
      [2,14,3],
      [11,3,14],
      [14,2,7],
      [7,15,14],
      [15,7,1],
      [15,8,16],
      [8,15,1],
      [18,19,17],
      [17,13,18],
      [20,21,18],
      [19,18,21],
      [13,17,9],
      [0,6,13],
      [13,9,0],
      [15,16,21],
      [21,20,15],
      [11,14,15],
      [12,10,11],
      [18,13,20],
      [11,15,20],
      [20,13,11],
      [12,11,13],
      [9,17,19],
      [16,8,19],
      [19,21,16],
      [9,19,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.314,-7.591],[3.85,-6.453]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.55,0.72],[4.63,6.7,0.58],[7.6,9.67,0.58],[10.57,12.64,0.58],[13.54,15.61,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 16.25,
    sill: true,
    ledge: 4.07,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-413-amsterdam",
  name: "Kerkstraat 413 (Amsterdam)",
  description: "Kerkstraat 413 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01314/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
