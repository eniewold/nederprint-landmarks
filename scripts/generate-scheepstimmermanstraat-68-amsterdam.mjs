// Scheepstimmermanstraat 68 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012127535",
  origin: [125210.76,487236.92],
  groundHeight: 44.263,
  groundSamplePoints: [[-2.965,-4.576],[4.339,-3.299]],
  groundNapM: 1.273,
  parts: [
  {
    vertices: [
      [3.698,-7.48,-0.55],
      [-0.946,-8.296,-0.55],
      [-3.701,7.48,-0.55],
      [0.94,8.284,-0.55],
      [-0.946,-8.296,9.845],
      [3.698,-7.48,9.875],
      [0.94,8.284,9.895],
      [-3.701,7.48,9.865],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[-0.946,-8.288],[3.699,-7.472]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.06,0.72],[4.25,6.2,0.65],[7.21,9.17,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.81,
    sill: false,
    ledge: 3.58,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepstimmermanstraat-68-amsterdam",
  name: "Scheepstimmermanstraat 68",
  description: "De gevel aan de waterzijde is circa 4,72 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_001487/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
