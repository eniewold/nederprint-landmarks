// Admiralengracht 250 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012091896",
  origin: [118837.61,487492.52],
  groundHeight: 44.378,
  groundSamplePoints: [[-6.834,-1.239],[-6.556,-2.779],[-7.112,0.302],[-7.867,-1.425]],
  groundNapM: 1.388,
  parts: [
  {
    vertices: [
      [-6.062,2.074,-0.55],
      [4.942,4.062,-0.55],
      [6.054,-2.099,-0.55],
      [-4.948,-4.088,-0.55],
      [2.083,3.546,-0.55],
      [3.205,-2.613,-0.55],
      [-1.127,-3.396,-0.55],
      [-2.228,2.767,-0.55],
      [2.083,3.546,13.612],
      [2.083,3.546,12.372],
      [-2.228,2.767,18.731],
      [4.942,4.062,12.366],
      [-6.062,2.074,14.332],
      [6.054,-2.099,12.36],
      [-4.948,-4.088,14.359],
      [-1.127,-3.396,18.745],
      [3.205,-2.613,12.365],
      [3.205,-2.613,13.6],
    ],
    faces: [
      [7,6,0],
      [6,3,0],
      [5,1,2],
      [6,7,5],
      [1,5,4],
      [4,5,7],
      [7,10,9],
      [9,4,7],
      [8,9,10],
      [4,9,11],
      [11,1,4],
      [0,12,7],
      [10,7,12],
      [1,11,13],
      [13,2,1],
      [12,0,3],
      [3,14,12],
      [14,3,6],
      [6,15,14],
      [16,6,5],
      [16,17,15],
      [6,16,15],
      [9,8,17],
      [17,16,9],
      [13,5,2],
      [5,13,16],
      [12,15,10],
      [15,12,14],
      [10,15,17],
      [17,8,10],
      [11,9,16],
      [16,13,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.062,2.082],[-4.949,-4.079]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.82,0.72],[5.01,7.51,0.65],[8.52,11.03,0.65],[11.58,14.08,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.9,
    sill: false,
    ledge: 4.06,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-250-amsterdam",
  name: "Admiralengracht 250",
  description: "De gevel aan de waterzijde is circa 6,26 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00167/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
