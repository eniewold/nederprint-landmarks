// Nieuwezijds Voorburgwal 110 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179568",
  origin: [121278.3,487627.39],
  groundHeight: 43.735,
  groundSamplePoints: [[7.041,-5.046],[6.361,-5.872],[7.721,-4.219],[7.852,-5.713]],
  groundNapM: 0.745,
  parts: [
  {
    vertices: [
      [7.36,-2.549,-0.55],
      [4.641,-5.855,-0.55],
      [-7.171,2.201,-0.55],
      [-4.618,5.945,-0.55],
      [-5.146,0.821,-0.55],
      [-2.411,4.38,-0.55],
      [5.946,-4.269,-0.55],
      [-7.171,2.201,11.532],
      [-5.146,0.821,11.547],
      [-3.987,2.329,14.215],
      [-3.987,2.329,11.504],
      [-5.146,0.821,12.98],
      [4.641,-5.855,12.88],
      [-4.618,5.945,11.429],
      [5.946,-4.269,14.209],
      [7.36,-2.549,12.862],
      [-2.411,4.38,11.446],
      [-2.411,4.38,12.645],
    ],
    faces: [
      [4,2,3],
      [6,5,0],
      [4,6,1],
      [5,4,3],
      [6,4,5],
      [7,2,4],
      [4,8,7],
      [11,10,8],
      [10,11,9],
      [8,4,1],
      [8,12,11],
      [12,8,1],
      [13,3,2],
      [2,7,13],
      [6,14,12],
      [12,1,6],
      [0,15,6],
      [14,6,15],
      [16,17,15],
      [0,5,16],
      [16,15,0],
      [17,16,10],
      [10,9,17],
      [3,13,5],
      [16,5,13],
      [11,12,9],
      [14,9,12],
      [14,15,17],
      [17,9,14],
      [8,10,7],
      [13,7,10],
      [16,13,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.639,-5.841],[7.359,-2.535]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.6,0.72],[4.68,6.71,0.58],[7.61,9.64,0.58],[10.54,12.58,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.22,
    sill: true,
    ledge: 4.12,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwezijds-voorburgwal-110-amsterdam",
  name: "Nieuwezijds Voorburgwal 110 (Amsterdam)",
  description: "Nieuwezijds Voorburgwal 110 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00638/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004690?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
