// Nieuwe Kerkstraat 38 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180906",
  origin: [122125.3,486329.71],
  groundHeight: 44.659,
  groundSamplePoints: [[-2.397,8.16],[-3.332,7.885],[-1.463,8.435],[-2.694,9.167]],
  groundNapM: 1.669,
  parts: [
  {
    vertices: [
      [-3.889,6.318,-0.55],
      [-0.151,7.417,-0.55],
      [3.752,-5.829,-0.55],
      [1.967,-6.355,-0.55],
      [2.292,-7.374,-0.55],
      [0.435,-7.921,-0.55],
      [0.435,-7.921,12.591],
      [2.292,-7.374,12.652],
      [1.967,-6.355,12.654],
      [3.752,-5.829,12.712],
      [-0.151,7.417,12.751],
      [-3.889,6.318,12.629],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [6,5,4],
      [4,7,6],
      [3,8,7],
      [7,4,3],
      [8,3,2],
      [2,9,8],
      [1,10,9],
      [9,2,1],
      [6,0,5],
      [0,6,11],
      [0,11,1],
      [10,1,11],
      [8,9,10],
      [6,7,8],
      [10,11,8],
      [6,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.147,7.415],[-3.885,6.315]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.69,0.72],[4.55,6.45,0.58],[7.33,9.23,0.58],[9.88,11.78,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.62,
    sill: true,
    ledge: 3.93,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-kerkstraat-38-amsterdam",
  name: "Nieuwe Kerkstraat 38 (Amsterdam)",
  description: "Nieuwe Kerkstraat 38 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02560/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003911?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
