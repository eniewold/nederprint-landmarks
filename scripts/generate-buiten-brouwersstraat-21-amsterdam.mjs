// Buiten Brouwersstraat 21 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179663",
  origin: [121232.32,488203.89],
  groundHeight: 45.252,
  groundSamplePoints: [[-4.281,-0.047],[-2.31,3.562],[-4.217,2.261],[-3.232,4.065]],
  groundNapM: 2.262,
  parts: [
  {
    vertices: [
      [-0.139,4.713,-0.55],
      [4.048,2.391,-0.55],
      [0.235,-4.649,-0.55],
      [-4.08,-2.505,-0.55],
      [-2.22,-3.429,-0.55],
      [1.785,3.646,-0.55],
      [1.785,3.646,12.996],
      [-0.139,4.713,10.386],
      [4.048,2.391,10.032],
      [-4.08,-2.505,10.43],
      [-2.22,-3.429,12.892],
      [0.235,-4.649,9.754],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [7,0,3],
      [3,9,7],
      [9,3,4],
      [4,10,9],
      [1,8,11],
      [11,2,1],
      [11,4,2],
      [4,11,10],
      [9,6,7],
      [6,9,10],
      [11,8,6],
      [6,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.14,4.719],[-4.081,-2.498]],
    margin: 0.44,
    bays: 3,
    entrance: 2,
    storeys: [[0.59,4.07,0.616],[4.81,6.98,0.58],[7.88,10.06,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.98,
    sill: true,
    ledge: 4.53,
  },
];

await canalBuilding(survey, facades, {
  slug: "buiten-brouwersstraat-21-amsterdam",
  name: "Buiten Brouwersstraat 21 (Amsterdam)",
  description: "Buiten Brouwersstraat 21 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02538/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003034?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
