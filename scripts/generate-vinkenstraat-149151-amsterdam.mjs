// Vinkenstraat 149–151 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173467",
  origin: [120799.87,488494.97],
  groundHeight: 43.883,
  groundSamplePoints: [[6.081,6.608],[4.986,7.591],[7.176,5.624],[6.783,7.389]],
  groundNapM: 0.893,
  parts: [
  {
    vertices: [
      [2.99,7.574,-0.55],
      [7.369,3.64,-0.55],
      [-3.014,-7.584,-0.55],
      [-7.361,-3.617,-0.55],
      [-0.184,-4.525,-0.55],
      [-4.221,-0.223,-0.55],
      [7.369,3.64,12.859],
      [2.99,7.574,12.903],
      [-4.221,-0.223,3.463],
      [-4.221,-0.223,12.867],
      [-0.184,-4.525,3.328],
      [-0.184,-4.525,12.821],
      [-7.361,-3.617,3.702],
      [-3.014,-7.584,3.543],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [8,9,7],
      [0,8,7],
      [11,8,10],
      [8,11,9],
      [1,6,10],
      [10,4,1],
      [11,10,6],
      [8,5,3],
      [3,12,8],
      [13,3,2],
      [3,13,12],
      [4,10,2],
      [13,2,10],
      [7,9,6],
      [11,6,9],
      [8,12,10],
      [13,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.368,3.636],[2.989,7.571]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.03,0.625],[4.12,6.1,0.625],[7.49,9.47,0.625],[10.29,12.27,0.625]],
    depth: 0.41,
    arch: 0,
    crown: 12.83,
    sill: false,
    ledge: 3.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "vinkenstraat-149151-amsterdam",
  name: "Vinkenstraat 149–151 (Amsterdam)",
  description: "Vinkenstraat 149–151 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00437/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005294?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
