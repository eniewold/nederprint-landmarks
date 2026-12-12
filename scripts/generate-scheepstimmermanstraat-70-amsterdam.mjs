// Scheepstimmermanstraat 70 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012062029",
  origin: [125215.39,487237.74],
  groundHeight: 44.207,
  groundSamplePoints: [[-2.757,-4.549],[4.129,-3.337]],
  groundNapM: 1.217,
  parts: [
  {
    vertices: [
      [-3.496,7.503,-0.55],
      [0.728,8.26,-0.55],
      [3.489,-7.524,-0.55],
      [-0.738,-8.265,-0.55],
      [2.638,-2.66,-0.55],
      [-1.514,-3.834,-0.55],
      [-2.372,1.072,-0.55],
      [1.796,2.153,-0.55],
      [-3.496,7.503,10.574],
      [-2.372,1.072,10.115],
      [-2.372,1.072,10.509],
      [1.796,2.153,10.062],
      [1.796,2.153,10.543],
      [-1.514,-3.834,10.05],
      [-1.514,-3.834,10.517],
      [-0.738,-8.265,10.515],
      [0.728,8.26,10.605],
      [3.489,-7.524,10.576],
      [2.638,-2.66,10.578],
      [2.638,-2.66,9.999],
      [-0.235,-3.969,10.029],
      [-0.235,-3.969,10.535],
    ],
    faces: [
      [5,2,3],
      [0,7,6],
      [7,0,1],
      [2,5,4],
      [4,6,7],
      [6,4,5],
      [9,0,6],
      [9,10,8],
      [0,9,8],
      [12,9,11],
      [9,12,10],
      [13,6,5],
      [6,13,9],
      [13,5,3],
      [13,15,14],
      [15,13,3],
      [0,8,1],
      [16,1,8],
      [15,3,2],
      [2,17,15],
      [20,21,19],
      [18,19,21],
      [1,16,11],
      [11,7,1],
      [12,11,16],
      [13,14,21],
      [21,20,13],
      [7,11,19],
      [19,4,7],
      [19,18,17],
      [2,4,19],
      [19,17,2],
      [8,10,12],
      [12,16,8],
      [13,20,9],
      [11,9,19],
      [20,19,9],
      [14,15,21],
      [17,18,21],
      [17,21,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.738,-8.258],[3.489,-7.516]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.28,0.72],[4.47,6.66,0.65],[7.67,9.85,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.49,
    sill: false,
    ledge: 3.8,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepstimmermanstraat-70-amsterdam",
  name: "Scheepstimmermanstraat 70",
  description: "De gevel aan de waterzijde is circa 4,29 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_001486/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
