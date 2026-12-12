// Wethouder Van Wijckstraat 78 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012071020",
  origin: [128150.3,478626.99],
  groundHeight: 42.172,
  groundSamplePoints: [[0.003,-5.893],[-1.421,-5.893],[1.427,-5.892],[0.003,-6.943]],
  groundNapM: -0.818,
  parts: [
  {
    vertices: [
      [-2.639,4.412,-0.55],
      [-2.638,4.524,-0.55],
      [2.821,4.54,-0.55],
      [2.85,-4.554,-0.55],
      [-2.844,-4.554,-0.55],
      [-2.848,4.418,-0.55],
      [-2.844,-4.554,5.494],
      [2.85,-4.554,5.538],
      [-2.638,4.524,5.501],
      [-2.639,4.412,5.501],
      [2.821,4.54,5.544],
      [-2.848,4.418,5.499],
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
      [2,10,7],
      [7,3,2],
      [6,5,4],
      [5,6,11],
      [5,11,0],
      [9,0,11],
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
    line: [[-2.845,-4.543],[2.85,-4.542]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.46,0.72],[3.65,4.82,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.46,
    sill: false,
    ledge: 2.98,
  },
];

await canalBuilding(survey, facades, {
  slug: "wethouder-van-wijckstraat-78-amsterdam",
  name: "Wethouder Van Wijckstraat 78",
  description: "De gevel aan de waterzijde is circa 5,7 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2018/07/19/TMX7316010203-000848/pano_0000_002405/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
