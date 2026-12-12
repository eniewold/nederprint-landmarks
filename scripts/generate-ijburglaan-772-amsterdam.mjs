// IJburglaan 772 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012133046",
  origin: [128178.41,485396.75],
  groundHeight: 44.343,
  groundSamplePoints: [[-4.602,-5.242],[-5.611,-4.354],[-3.594,-6.13],[-5.296,-6.03]],
  groundNapM: 1.353,
  parts: [
  {
    vertices: [
      [-1.692,-6.008,-0.55],
      [-5.727,-2.456,-0.55],
      [1.688,5.993,-0.55],
      [5.729,2.449,-0.55],
      [-5.727,-2.456,10.494],
      [-1.692,-6.008,10.53],
      [5.729,2.449,10.454],
      [1.688,5.993,10.417],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.727,-2.453],[-1.693,-6.004]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.27,0.72],[4.46,6.64,0.65],[7.65,9.82,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.46,
    sill: false,
    ledge: 3.79,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-772-amsterdam",
  name: "IJburglaan 772",
  description: "De gevel aan de waterzijde is circa 5,37 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000495/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
