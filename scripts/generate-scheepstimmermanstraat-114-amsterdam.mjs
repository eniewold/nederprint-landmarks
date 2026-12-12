// Scheepstimmermanstraat 114 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012101928",
  origin: [125304.36,487253.35],
  groundHeight: 44.091,
  groundSamplePoints: [[4.105,-3.347],[-2.721,-4.541]],
  groundNapM: 1.101,
  parts: [
  {
    vertices: [
      [3.464,-7.525,-0.55],
      [-0.702,-8.256,-0.55],
      [-3.463,7.505,-0.55],
      [0.706,8.225,-0.55],
      [-0.702,-8.256,9.075],
      [3.464,-7.525,9.137],
      [0.706,8.225,9.116],
      [-3.463,7.505,9.053],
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
    line: [[-0.701,-8.248],[3.465,-7.517]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.8,0.72],[3.99,5.7,0.65],[6.71,8.41,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.05,
    sill: false,
    ledge: 3.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepstimmermanstraat-114-amsterdam",
  name: "Scheepstimmermanstraat 114",
  description: "De gevel aan de waterzijde is circa 4,23 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_001477/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
