// Fokke Simonszstraat 21 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179895",
  origin: [121297.03,485961.1],
  groundHeight: 43.426,
  groundSamplePoints: [[-1.113,-6.612],[0.037,-6.786],[-2.262,-6.439],[-1.27,-7.65]],
  groundNapM: 0.436,
  parts: [
  {
    vertices: [
      [1.389,-5.611,-0.55],
      [-3.21,-4.916,-0.55],
      [-1.801,4.546,-0.55],
      [0.84,4.153,-0.55],
      [1.187,6.489,-0.55],
      [3.146,6.198,-0.55],
      [2.846,4.181,-0.55],
      [2.094,-0.871,-0.55],
      [-2.504,-0.177,-0.55],
      [0.887,4.47,-0.55],
      [-2.504,-0.177,15.387],
      [-3.21,-4.916,14.375],
      [0.84,4.153,14.336],
      [-1.801,4.546,14.369],
      [1.389,-5.611,14.319],
      [2.094,-0.871,15.331],
      [0.887,4.47,14.268],
      [0.887,4.47,12.102],
      [2.846,4.181,14.243],
      [2.846,4.181,11.922],
      [1.187,6.489,12.095],
      [3.146,6.198,11.915],
    ],
    faces: [
      [7,0,1],
      [8,2,3],
      [6,9,4],
      [4,5,6],
      [8,7,1],
      [7,8,3],
      [9,6,3],
      [7,3,6],
      [11,8,1],
      [8,11,10],
      [2,13,12],
      [12,3,2],
      [13,2,8],
      [8,10,13],
      [14,1,0],
      [1,14,11],
      [7,15,14],
      [14,0,7],
      [17,9,3],
      [17,12,16],
      [12,17,3],
      [17,16,18],
      [18,19,17],
      [20,4,9],
      [9,17,20],
      [5,21,6],
      [19,6,21],
      [4,20,21],
      [21,5,4],
      [19,18,15],
      [7,6,19],
      [19,15,7],
      [10,11,15],
      [14,15,11],
      [17,19,20],
      [21,20,19],
      [13,10,12],
      [18,16,12],
      [15,12,10],
      [15,18,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.21,-4.93],[1.388,-5.625]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.97,0.72],[5.05,7.35,0.58],[8.25,10.56,0.58],[11.46,13.76,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 14.4,
    sill: true,
    ledge: 4.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "fokke-simonszstraat-21-amsterdam",
  name: "Fokke Simonszstraat 21 (Amsterdam)",
  description: "Fokke Simonszstraat 21 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00840/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002892?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
