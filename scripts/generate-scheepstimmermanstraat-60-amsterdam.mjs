// Scheepstimmermanstraat 60 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012068944",
  origin: [125191.31,487233.51],
  groundHeight: 44.517,
  groundSamplePoints: [[-2.791,-4.553],[4.177,-3.332]],
  groundNapM: 1.527,
  parts: [
  {
    vertices: [
      [-3.528,7.49,-0.55],
      [0.78,8.244,-0.55],
      [3.535,-7.512,-0.55],
      [-0.772,-8.268,-0.55],
      [0.78,8.244,9.541],
      [-3.528,7.49,9.541],
      [-0.772,-8.268,9.752],
      [3.535,-7.512,9.752],
      [0.269,-1.872,9.671],
      [0.269,-1.872,7.102],
      [1.782,-2.725,7.161],
      [1.782,-2.725,9.686],
      [1.569,-2.967,7.145],
      [1.569,-2.967,9.689],
      [1.352,-3.684,7.12],
      [1.352,-3.684,9.697],
      [-1.219,-3.579,9.69],
      [-1.219,-3.579,6.993],
      [-1.281,-3.536,6.99],
      [-1.281,-3.536,9.689],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [5,0,3],
      [3,6,5],
      [1,4,2],
      [7,2,4],
      [6,3,2],
      [2,7,6],
      [8,9,10],
      [10,11,8],
      [13,10,12],
      [10,13,11],
      [15,12,14],
      [12,15,13],
      [18,19,17],
      [16,17,19],
      [9,8,19],
      [19,18,9],
      [17,16,14],
      [15,14,16],
      [19,5,6],
      [11,13,15],
      [5,19,8],
      [19,6,16],
      [5,8,4],
      [16,6,15],
      [11,4,8],
      [7,15,6],
      [7,4,11],
      [11,15,7],
      [9,18,17],
      [12,10,9],
      [17,14,9],
      [12,9,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.772,-8.26],[3.536,-7.504]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.02,0.72],[4.21,6.14,0.65],[7.15,9.07,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.71,
    sill: false,
    ledge: 3.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepstimmermanstraat-60-amsterdam",
  name: "Scheepstimmermanstraat 60",
  description: "De gevel aan de waterzijde is circa 4,37 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_001517/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
