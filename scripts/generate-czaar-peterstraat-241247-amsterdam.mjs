// Czaar Peterstraat 241–247 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180821",
  origin: [123975.44,487181.69],
  groundHeight: 43.948,
  groundSamplePoints: [[4.041,-3.976],[3.171,-4.84],[4.91,-3.113],[4.781,-4.721]],
  groundNapM: 0.958,
  parts: [
  {
    vertices: [
      [1.351,-4.744,-0.55],
      [-5.014,1.688,-0.55],
      [-3.055,3.633,-0.55],
      [-2.352,2.924,-0.55],
      [-0.835,4.43,-0.55],
      [4.829,-1.291,-0.55],
      [3.185,-2.923,-0.55],
      [-4.15,0.815,-0.55],
      [-2.512,2.676,17.271],
      [-2.512,2.676,13.011],
      [-4.15,0.815,12.924],
      [-4.15,0.815,13.932],
      [-2.352,2.924,16.893],
      [-2.352,2.924,13.02],
      [4.829,-1.291,14.2],
      [-0.835,4.43,14.096],
      [-3.055,3.633,13.0],
      [-5.014,1.688,12.899],
      [1.351,-4.744,13.743],
      [3.185,-2.923,17.228],
    ],
    faces: [
      [3,5,6],
      [6,0,7],
      [3,1,2],
      [5,3,4],
      [1,3,7],
      [7,3,6],
      [11,9,10],
      [9,11,8],
      [12,13,9],
      [9,8,12],
      [4,15,5],
      [14,5,15],
      [1,17,2],
      [16,2,17],
      [2,16,3],
      [13,3,16],
      [13,12,15],
      [4,3,13],
      [13,15,4],
      [17,1,7],
      [7,10,17],
      [10,7,0],
      [10,18,11],
      [18,10,0],
      [18,0,6],
      [6,19,18],
      [14,6,5],
      [6,14,19],
      [13,16,9],
      [10,9,17],
      [17,9,16],
      [8,11,19],
      [18,19,11],
      [12,8,19],
      [14,15,12],
      [12,19,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.351,-4.745],[4.828,-1.292]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.81,0.532],[5.0,7.48,0.532],[7.93,10.42,0.532],[11.43,13.91,0.532]],
    depth: 0.41,
    arch: 0,
    crown: 14.83,
    sill: false,
    ledge: 4.05,
    top: {"center":2.45,"width":3.82,"peak":18.06,"eave":14.68,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "czaar-peterstraat-241247-amsterdam",
  name: "Czaar Peterstraat 241–247 (Amsterdam)",
  description: "Czaar Peterstraat 241–247 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_09-55-15_00004/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003178?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
