// Max Euweplein 29–41 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168689",
  origin: [120677.23,486152.69],
  groundHeight: 44.09,
  groundSamplePoints: [[6.613,-6.42],[3.559,-9.565],[9.666,-3.276],[5.86,-5.689]],
  groundNapM: 1.1,
  parts: [
  {
    vertices: [
      [1.209,11.041,-0.55],
      [10.998,1.535,-0.55],
      [-1.216,-11.043,-0.55],
      [-11.007,-1.539,-0.55],
      [-3.246,-9.073,-0.55],
      [10.467,2.051,-0.55],
      [10.485,1.007,-0.55],
      [10.467,2.051,13.164],
      [10.467,2.051,5.671],
      [1.209,11.041,13.311],
      [10.998,1.535,5.833],
      [-11.007,-1.539,13.332],
      [-3.246,-9.073,5.09],
      [-3.246,-9.073,13.208],
      [7.789,2.22,5.074],
      [7.789,2.22,13.189],
      [9.768,1.329,13.165],
      [9.768,1.329,5.669],
      [9.768,1.329,5.064],
      [10.485,1.007,5.061],
      [10.485,1.007,5.832],
      [-1.216,-11.043,5.078],
    ],
    faces: [
      [0,4,3],
      [6,0,5],
      [5,1,6],
      [4,6,2],
      [4,0,6],
      [0,9,8],
      [8,5,0],
      [7,8,9],
      [5,8,1],
      [10,1,8],
      [12,3,4],
      [12,13,11],
      [3,12,11],
      [14,15,12],
      [13,12,15],
      [8,7,16],
      [16,17,8],
      [17,18,19],
      [19,20,17],
      [9,0,3],
      [3,11,9],
      [6,19,2],
      [21,2,19],
      [21,4,2],
      [4,21,12],
      [1,10,19],
      [19,6,1],
      [20,19,10],
      [17,14,18],
      [17,16,15],
      [14,17,15],
      [21,19,18],
      [14,12,21],
      [21,18,14],
      [8,17,20],
      [20,10,8],
      [11,13,15],
      [16,7,15],
      [9,11,15],
      [9,15,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.216,-11.038],[10.998,1.541]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,2.24,0.72],[3.29,4.39,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.03,
    sill: false,
    ledge: 2.76,
  },
];

await canalBuilding(survey, facades, {
  slug: "max-euweplein-2941-amsterdam",
  name: "Max Euweplein 29–41",
  description: "De gevel aan de waterzijde is circa 17,53 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001968/pano_0000_000148/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
