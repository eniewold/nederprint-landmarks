// Nieuwezijds Voorburgwal 82 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175120",
  origin: [121330.26,487686.72],
  groundHeight: 44.028,
  groundSamplePoints: [[6.81,-4.997],[7.571,-4.054],[6.049,-5.939],[7.627,-5.656]],
  groundNapM: 1.038,
  parts: [
  {
    vertices: [
      [-7.234,2.312,-0.55],
      [-4.139,5.908,-0.55],
      [7.283,-2.278,-0.55],
      [6.986,-2.644,-0.55],
      [6.868,-2.547,-0.55],
      [4.449,-5.541,-0.55],
      [4.568,-5.637,-0.55],
      [4.24,-6.047,-0.55],
      [-1.518,4.029,-0.55],
      [-4.843,0.57,-0.55],
      [-4.139,5.908,6.682],
      [-7.234,2.312,6.527],
      [4.24,-6.047,14.327],
      [4.568,-5.637,14.329],
      [4.449,-5.541,14.329],
      [-1.518,4.029,14.339],
      [-1.518,4.029,6.67],
      [-4.843,0.57,6.516],
      [-4.843,0.57,14.313],
      [6.986,-2.644,14.35],
      [7.283,-2.278,14.352],
      [6.868,-2.547,14.35],
    ],
    faces: [
      [9,1,8],
      [2,3,4],
      [5,6,7],
      [1,9,0],
      [4,8,2],
      [9,5,7],
      [5,8,4],
      [9,8,5],
      [11,1,0],
      [1,11,10],
      [6,13,12],
      [12,7,6],
      [5,14,13],
      [13,6,5],
      [18,16,17],
      [16,18,15],
      [2,20,19],
      [19,3,2],
      [4,21,14],
      [14,5,4],
      [21,4,3],
      [3,19,21],
      [17,9,7],
      [17,12,18],
      [12,17,7],
      [17,0,9],
      [0,17,11],
      [16,15,20],
      [2,8,16],
      [16,20,2],
      [1,10,16],
      [16,8,1],
      [21,19,20],
      [12,13,14],
      [15,18,14],
      [21,20,15],
      [12,14,18],
      [14,21,15],
      [11,17,10],
      [16,10,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.238,-6.033],[7.281,-2.264]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.36,3.76,0.526],[4.74,7.01,0.526],[7.91,10.19,0.526],[11.09,13.37,0.526]],
    depth: 0.41,
    arch: 0,
    crown: 14.29,
    sill: true,
    ledge: 4.46,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwezijds-voorburgwal-82-amsterdam",
  name: "Nieuwezijds Voorburgwal 82 (Amsterdam)",
  description: "Nieuwezijds Voorburgwal 82 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00625/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004690?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
