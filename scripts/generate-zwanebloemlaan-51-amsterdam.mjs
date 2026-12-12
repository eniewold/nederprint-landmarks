// Zwanebloemlaan 51 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012061534",
  origin: [128168.11,485318.24],
  groundHeight: 43.162,
  groundSamplePoints: [[6.298,7.186],[5.083,8.252],[7.513,6.121],[6.991,7.976]],
  groundNapM: 0.172,
  parts: [
  {
    vertices: [
      [7.838,4.036,-0.55],
      [-2.971,-8.304,-0.55],
      [-7.838,-4.033,-0.55],
      [2.978,8.299,-0.55],
      [0.727,5.732,-0.55],
      [-4.656,-6.825,-0.55],
      [5.9,1.823,-0.55],
      [7.838,4.036,4.02],
      [2.978,8.299,4.021],
      [-4.656,-6.825,6.743],
      [-2.971,-8.304,6.88],
      [-4.656,-6.825,9.915],
      [4.125,3.165,6.709],
      [4.125,3.165,9.888],
      [5.9,1.823,3.896],
      [5.9,1.823,6.845],
      [4.125,3.165,3.889],
      [0.727,5.732,3.877],
      [0.727,5.732,9.965],
      [-7.838,-4.033,9.991],
    ],
    faces: [
      [5,2,4],
      [6,3,0],
      [5,6,1],
      [6,5,4],
      [3,6,4],
      [3,8,7],
      [7,0,3],
      [9,5,1],
      [1,10,9],
      [12,13,9],
      [11,9,13],
      [0,7,14],
      [14,6,0],
      [14,15,10],
      [1,6,14],
      [14,10,1],
      [17,18,12],
      [12,16,17],
      [13,12,18],
      [17,3,4],
      [3,17,8],
      [9,2,5],
      [9,11,19],
      [2,9,19],
      [17,4,2],
      [17,19,18],
      [19,17,2],
      [16,12,14],
      [15,14,12],
      [8,17,16],
      [14,7,16],
      [8,16,7],
      [11,13,18],
      [18,19,11],
      [9,10,12],
      [15,12,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.838,4.04],[2.978,8.303]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.33,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.97,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-51-amsterdam",
  name: "Zwanebloemlaan 51",
  description: "De gevel aan de waterzijde is circa 6,46 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000073/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
