// Elckerlijcstraat 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012110587",
  origin: [118321.42,487710.93],
  groundHeight: 43.787,
  groundSamplePoints: [[1.275,-4.571],[3.835,-3.743],[-1.285,-5.398],[1.598,-5.57]],
  groundNapM: 0.797,
  parts: [
  {
    vertices: [
      [-4.334,-4.406,-0.55],
      [-4.422,-4.429,-0.55],
      [-6.213,1.141,-0.55],
      [0.115,3.187,-0.55],
      [-0.182,4.11,-0.55],
      [3.73,5.373,-0.55],
      [5.98,-1.622,-0.55],
      [-4.176,-4.904,-0.55],
      [5.98,-1.622,14.481],
      [3.73,5.373,14.508],
      [-0.182,4.11,14.433],
      [0.115,3.187,14.43],
      [-6.213,1.141,14.308],
      [-4.422,-4.429,14.286],
      [-4.334,-4.406,14.288],
      [-4.176,-4.904,14.286],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [0,6,7],
      [0,2,3],
      [6,3,5],
      [6,0,3],
      [5,9,8],
      [8,6,5],
      [11,4,3],
      [4,11,10],
      [4,10,5],
      [9,5,10],
      [2,12,3],
      [11,3,12],
      [13,1,0],
      [0,14,13],
      [13,2,1],
      [2,13,12],
      [15,7,6],
      [6,8,15],
      [15,0,7],
      [0,15,14],
      [12,13,14],
      [9,10,11],
      [15,8,14],
      [11,12,14],
      [9,11,8],
      [11,14,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.26,-4.941],[5.98,-1.631]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.69,0.72],[3.88,5.56,0.65],[6.57,8.26,0.65],[9.27,10.95,0.65],[11.96,13.64,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.28,
    sill: false,
    ledge: 3.21,
  },
];

await canalBuilding(survey, facades, {
  slug: "elckerlijcstraat-2-amsterdam",
  name: "Elckerlijcstraat 2",
  description: "De gevel aan de waterzijde is circa 10,76 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/14/TMX7316010203-001953/pano_0000_000305/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
