// Scheepstimmermanstraat 40 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012124857",
  origin: [125121.8,487221.28],
  groundHeight: 44.36,
  groundSamplePoints: [[-2.707,-4.541],[4.104,-3.34]],
  groundNapM: 1.37,
  parts: [
  {
    vertices: [
      [-3.46,7.505,-0.55],
      [0.691,8.237,-0.55],
      [3.469,-7.523,-0.55],
      [-0.684,-8.254,-0.55],
      [2.735,-3.359,-0.55],
      [-1.462,-3.839,-0.55],
      [0.691,8.237,9.801],
      [-3.46,7.505,9.826],
      [-1.462,-3.839,8.069],
      [-1.462,-3.839,10.7],
      [-0.684,-8.254,7.886],
      [2.735,-3.359,8.006],
      [2.735,-3.359,10.696],
      [3.469,-7.523,7.833],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [5,4,3],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [8,9,7],
      [0,8,7],
      [10,5,3],
      [5,10,8],
      [12,8,11],
      [8,12,9],
      [1,6,11],
      [11,4,1],
      [12,11,6],
      [13,3,2],
      [3,13,10],
      [4,11,13],
      [13,2,4],
      [7,9,6],
      [12,6,9],
      [8,10,11],
      [13,11,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.683,-8.246],[3.469,-7.514]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.64,0.72],[4.83,7.19,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.83,
    sill: false,
    ledge: 4.16,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepstimmermanstraat-40-amsterdam",
  name: "Scheepstimmermanstraat 40",
  description: "De gevel aan de waterzijde is circa 4,22 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_001496/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
