// Scheepstimmermanstraat 32 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012140302",
  origin: [125106.58,487218.6],
  groundHeight: 44.203,
  groundSamplePoints: [[-3.146,-4.62],[4.538,-3.266]],
  groundNapM: 1.213,
  parts: [
  {
    vertices: [
      [-3.9,7.425,-0.55],
      [1.126,8.311,-0.55],
      [3.902,-7.448,-0.55],
      [-1.123,-8.334,-0.55],
      [3.357,-4.353,-0.55],
      [-1.697,-5.073,-0.55],
      [1.126,8.311,9.938],
      [-3.9,7.425,9.982],
      [-1.697,-5.073,7.026],
      [-1.697,-5.073,9.879],
      [3.357,-4.353,7.029],
      [3.357,-4.353,9.833],
      [-1.123,-8.334,7.33],
      [3.902,-7.448,7.317],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [8,9,7],
      [0,8,7],
      [11,8,10],
      [8,11,9],
      [8,5,3],
      [3,12,8],
      [1,6,10],
      [10,4,1],
      [11,10,6],
      [13,3,2],
      [3,13,12],
      [4,10,2],
      [13,2,10],
      [7,9,6],
      [11,6,9],
      [8,12,10],
      [13,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.122,-8.326],[3.903,-7.44]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.35,0.72],[4.54,6.62,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.26,
    sill: false,
    ledge: 3.87,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepstimmermanstraat-32-amsterdam",
  name: "Scheepstimmermanstraat 32",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_001497/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
