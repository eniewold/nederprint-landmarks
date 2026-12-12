// Henri Berssenbruggehof 23 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012140193",
  origin: [128190.32,485707.16],
  groundHeight: 43.329,
  groundSamplePoints: [[4.343,-9.097],[3.651,-9.887]],
  groundNapM: 0.339,
  parts: [
  {
    vertices: [
      [-10.834,5.422,-0.55],
      [-6.905,9.891,-0.55],
      [11.081,-5.912,-0.55],
      [7.461,-10.041,-0.55],
      [-1.449,-2.226,-0.55],
      [-1.798,-2.623,-0.55],
      [10.125,-7.003,-0.55],
      [5.162,-8.024,-0.55],
      [-6.905,9.891,11.856],
      [-10.834,5.422,11.792],
      [-1.798,-2.623,11.718],
      [-1.449,-2.226,11.724],
      [10.125,-7.003,11.696],
      [10.125,-7.003,9.008],
      [11.081,-5.912,11.711],
      [8.468,-4.531,11.721],
      [8.468,-4.531,9.008],
      [5.162,-8.024,8.902],
      [7.461,-10.041,8.92],
      [5.162,-8.024,11.671],
    ],
    faces: [
      [7,2,6],
      [6,3,7],
      [4,5,0],
      [2,4,1],
      [2,7,4],
      [1,4,0],
      [9,1,0],
      [1,9,8],
      [10,0,5],
      [0,10,9],
      [4,11,10],
      [10,5,4],
      [2,14,13],
      [13,6,2],
      [12,13,14],
      [12,16,13],
      [16,12,15],
      [17,7,3],
      [3,18,17],
      [6,13,18],
      [18,3,6],
      [17,4,7],
      [17,19,11],
      [4,17,11],
      [16,15,19],
      [19,17,16],
      [1,8,14],
      [14,2,1],
      [18,13,17],
      [16,17,13],
      [15,12,14],
      [11,19,15],
      [9,10,11],
      [15,14,8],
      [9,11,8],
      [15,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.461,-10.036],[11.08,-5.908]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.75,0.72],[3.94,5.6,0.65],[6.61,8.26,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.9,
    sill: false,
    ledge: 3.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "henri-berssenbruggehof-23-amsterdam",
  name: "Henri Berssenbruggehof 23",
  description: "De gevel aan de waterzijde is circa 5,49 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000538/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
