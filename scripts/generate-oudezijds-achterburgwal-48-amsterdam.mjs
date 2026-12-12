// Oudezijds Achterburgwal 48 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178009",
  origin: [121778.12,487463.8],
  groundHeight: 43.62,
  groundSamplePoints: [[7.16,-3.855],[6.35,-5.029],[7.97,-2.682],[8.024,-4.452]],
  groundNapM: 0.63,
  parts: [
  {
    vertices: [
      [-7.363,0.599,-0.55],
      [-4.843,5.526,-0.55],
      [7.67,-0.736,-0.55],
      [4.45,-5.367,-0.55],
      [4.429,-5.432,-0.55],
      [-1.263,3.735,-0.55],
      [-4.124,-1.058,-0.55],
      [-5.036,5.15,-0.55],
      [-5.036,5.15,7.337],
      [-7.363,0.599,7.401],
      [-4.843,5.526,9.709],
      [-5.036,5.15,10.362],
      [-4.124,-1.058,10.351],
      [-4.124,-1.058,7.461],
      [4.429,-5.432,10.348],
      [4.45,-5.367,10.348],
      [7.67,-0.736,10.359],
      [-1.263,3.735,9.549],
      [-1.263,3.735,10.362],
      [-1.533,3.282,10.361],
      [-1.533,3.282,7.403],
    ],
    faces: [
      [3,5,2],
      [3,4,6],
      [6,0,7],
      [5,7,1],
      [5,3,6],
      [5,6,7],
      [8,7,0],
      [0,9,8],
      [8,1,7],
      [8,11,10],
      [1,8,10],
      [13,6,4],
      [13,14,12],
      [14,13,4],
      [9,0,6],
      [6,13,9],
      [2,16,15],
      [15,3,2],
      [3,15,14],
      [14,4,3],
      [17,18,16],
      [2,5,17],
      [17,16,2],
      [18,17,19],
      [1,10,17],
      [17,5,1],
      [11,8,20],
      [20,19,11],
      [19,20,13],
      [13,12,19],
      [8,9,13],
      [13,20,8],
      [17,10,19],
      [11,19,10],
      [16,18,19],
      [12,14,15],
      [16,19,15],
      [12,15,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.429,-5.436],[7.669,-0.741]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.72,0.72],[4.8,6.79,0.58],[7.69,9.67,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 10.31,
    sill: true,
    ledge: 4.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-achterburgwal-48-amsterdam",
  name: "Oudezijds Achterburgwal 48",
  description: "De gevel aan de waterzijde is circa 5,7 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01563/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
