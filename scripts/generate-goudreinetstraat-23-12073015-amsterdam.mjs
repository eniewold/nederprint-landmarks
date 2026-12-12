// Goudreinetstraat 23 · pand 073015 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012073015",
  origin: [121917.92,491588.66],
  groundHeight: 44.255,
  groundSamplePoints: [[8.936,-3.701],[9.454,-1.805],[8.419,-5.597],[9.949,-3.978]],
  groundNapM: 1.265,
  parts: [
  {
    vertices: [
      [-5.666,5.605,-0.55],
      [-4.974,8.07,-0.55],
      [2.532,6.023,-0.55],
      [1.547,2.403,-0.55],
      [8.67,0.46,-0.55],
      [6.599,-7.123,-0.55],
      [-4.6,-4.041,-0.55],
      [-4.442,-3.471,-0.55],
      [-7.901,-2.519,-0.55],
      [2.532,6.023,3.208],
      [-4.442,-3.471,3.184],
      [-4.6,-4.041,3.182],
      [6.599,-7.123,3.192],
      [-7.901,-2.519,3.181],
      [8.67,0.46,3.207],
      [1.547,2.403,3.201],
      [-4.974,8.07,3.201],
      [-5.666,5.605,3.196],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [5,6,7],
      [7,8,0],
      [0,2,3],
      [3,5,7],
      [7,0,3],
      [11,7,6],
      [7,11,10],
      [11,6,5],
      [5,12,11],
      [13,8,7],
      [7,10,13],
      [4,14,12],
      [12,5,4],
      [3,15,4],
      [14,4,15],
      [2,9,15],
      [15,3,2],
      [17,1,0],
      [1,17,16],
      [1,16,2],
      [9,2,16],
      [13,0,8],
      [0,13,17],
      [9,16,17],
      [12,14,15],
      [10,11,12],
      [17,13,10],
      [15,9,17],
      [10,12,15],
      [15,17,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.599,-7.138],[8.669,0.446]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.51,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "goudreinetstraat-23-12073015-amsterdam",
  name: "Goudreinetstraat 23 · pand 073015",
  description: "De gevel aan de waterzijde is circa 7,86 m breed. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/07/05/TMX7316010203-000353/pano_0000_000335/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
