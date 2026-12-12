// IJsbaanpad 6 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012219824",
  origin: [118761.88,483904.52],
  groundHeight: 43.826,
  groundSamplePoints: [[-0.801,3.731],[-3.246,3.211],[1.645,4.251],[-1.019,4.758]],
  groundNapM: 0.836,
  parts: [
  {
    vertices: [
      [-5.129,1.284,-0.55],
      [-5.168,1.432,-0.55],
      [4.369,3.461,-0.55],
      [5.406,-1.361,-0.55],
      [-4.374,-3.441,-0.55],
      [-5.381,1.229,-0.55],
      [-4.374,-3.441,3.257],
      [5.406,-1.361,3.26],
      [-5.168,1.432,3.245],
      [-5.129,1.284,3.245],
      [4.369,3.461,3.247],
      [-5.381,1.229,3.245],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,0],
      [3,0,2],
      [6,4,3],
      [3,7,6],
      [8,1,0],
      [0,9,8],
      [1,8,2],
      [10,2,8],
      [2,10,3],
      [7,3,10],
      [11,5,4],
      [4,6,11],
      [5,11,9],
      [9,0,5],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.371,3.451],[-5.411,1.37]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.57,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-5.411,1.37],[-4.371,-3.451]],
    margin: 0.39,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.57,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijsbaanpad-6-amsterdam",
  name: "IJsbaanpad 6",
  description: "De gevel aan de waterzijde is circa 10,0 m breed. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001966/pano_0000_000262/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
