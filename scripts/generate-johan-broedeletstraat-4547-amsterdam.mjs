// Johan Broedeletstraat 45–47 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012104566",
  origin: [117341.51,487535.97],
  groundHeight: 42.608,
  groundSamplePoints: [[-1.371,-5.879],[-1.636,-6.895]],
  groundNapM: -0.382,
  parts: [
  {
    vertices: [
      [3.837,-5.835,-0.55],
      [-5.894,-3.29,-0.55],
      [-3.358,6.402,-0.55],
      [1.014,5.258,-0.55],
      [0.699,4.055,-0.55],
      [5.975,2.642,-0.55],
      [5.828,2.08,-0.55],
      [5.908,2.04,-0.55],
      [1.014,5.258,7.905],
      [-3.358,6.402,7.856],
      [0.699,4.055,7.894],
      [-5.894,-3.29,7.766],
      [3.837,-5.835,7.876],
      [5.908,2.04,7.949],
      [5.828,2.08,7.948],
      [5.975,2.642,7.954],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,6],
      [6,7,0],
      [1,4,0],
      [4,6,0],
      [2,9,3],
      [8,3,9],
      [3,8,10],
      [10,4,3],
      [11,1,0],
      [0,12,11],
      [11,2,1],
      [2,11,9],
      [7,13,12],
      [12,0,7],
      [6,14,7],
      [13,7,14],
      [4,10,5],
      [15,5,10],
      [5,15,14],
      [14,6,5],
      [12,13,14],
      [9,11,10],
      [10,8,9],
      [14,15,10],
      [12,10,11],
      [12,14,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.359,6.392],[-5.895,-3.3]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.6,0.72],[4.79,7.11,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.75,
    sill: false,
    ledge: 4.12,
  },
];

await canalBuilding(survey, facades, {
  slug: "johan-broedeletstraat-4547-amsterdam",
  name: "Johan Broedeletstraat 45–47",
  description: "De gevel aan de waterzijde is circa 10,02 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000913/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
