// Nieuwmarkt 38 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182850",
  origin: [121782.27,487268.2],
  groundHeight: 44.378,
  groundSamplePoints: [[4.243,-2.051],[4.954,-0.538],[3.532,-3.563],[5.193,-2.497]],
  groundNapM: 1.388,
  parts: [
  {
    vertices: [
      [1.599,-4.502,-0.55],
      [-4.481,-1.521,-0.55],
      [-1.552,4.486,-0.55],
      [4.444,1.548,-0.55],
      [3.612,-0.222,-0.55],
      [2.497,-2.593,-0.55],
      [2.013,-3.623,-0.55],
      [-3.943,-0.42,-0.55],
      [-2.872,1.778,-0.55],
      [-3.943,-0.42,13.263],
      [-4.481,-1.521,14.098],
      [4.444,1.548,11.825],
      [-1.552,4.486,12.225],
      [2.013,-3.623,13.19],
      [2.497,-2.593,14.99],
      [1.599,-4.502,13.85],
      [-2.872,1.778,17.133],
      [3.612,-0.222,15.01],
      [2.118,-0.88,17.108],
    ],
    faces: [
      [2,3,4],
      [1,6,0],
      [6,1,7],
      [4,8,2],
      [8,4,5],
      [6,7,5],
      [8,5,7],
      [9,7,1],
      [1,10,9],
      [2,12,11],
      [11,3,2],
      [5,14,13],
      [13,6,5],
      [15,1,0],
      [1,15,10],
      [6,13,0],
      [15,0,13],
      [9,8,7],
      [8,9,16],
      [12,2,8],
      [8,16,12],
      [4,17,14],
      [14,5,4],
      [3,11,4],
      [17,4,11],
      [9,10,13],
      [15,13,10],
      [13,16,9],
      [16,13,14],
      [16,14,18],
      [12,16,18],
      [17,11,12],
      [12,18,17],
      [18,14,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.599,-4.501],[4.444,1.549]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.17,0.514],[4.36,6.49,0.514],[7.5,9.62,0.514],[10.63,12.76,0.514]],
    depth: 0.41,
    arch: 0,
    crown: 13.4,
    sill: false,
    ledge: 3.69,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwmarkt-38-amsterdam",
  name: "Nieuwmarkt 38 (Amsterdam)",
  description: "Nieuwmarkt 38 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02935/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003878?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
