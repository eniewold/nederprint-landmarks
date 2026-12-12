// Stettineiland 57 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247621",
  origin: [120435.93,489717.7],
  groundHeight: 42.969,
  groundSamplePoints: [[2.883,2.405],[-2.877,-2.412]],
  groundNapM: -0.021,
  parts: [
  {
    vertices: [
      [-5.413,2.742,-0.55],
      [-1.725,5.828,-0.55],
      [5.416,-2.738,-0.55],
      [1.733,-5.831,-0.55],
      [-0.223,-3.486,-0.55],
      [3.275,-0.171,-0.55],
      [-2.899,-0.275,-0.55],
      [0.796,2.804,-0.55],
      [-5.413,2.742,9.746],
      [-2.899,-0.275,13.347],
      [-0.223,-3.486,7.679],
      [-0.223,-3.486,9.648],
      [-1.725,5.828,9.754],
      [0.796,2.804,13.363],
      [1.733,-5.831,7.869],
      [5.416,-2.738,7.886],
      [3.275,-0.171,7.677],
      [3.275,-0.171,9.935],
    ],
    faces: [
      [7,0,1],
      [6,7,5],
      [4,2,3],
      [5,4,6],
      [0,7,6],
      [2,4,5],
      [8,0,6],
      [6,9,8],
      [10,6,4],
      [10,11,9],
      [6,10,9],
      [0,8,1],
      [12,1,8],
      [1,12,7],
      [13,7,12],
      [10,4,3],
      [3,14,10],
      [14,3,2],
      [2,15,14],
      [11,10,16],
      [16,17,11],
      [5,16,2],
      [15,2,16],
      [7,13,16],
      [16,5,7],
      [17,16,13],
      [8,9,13],
      [13,12,8],
      [10,14,15],
      [15,16,10],
      [9,11,17],
      [17,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.724,5.824],[-5.413,2.739]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.19,0.72],[4.38,6.46,0.65],[7.47,9.56,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.2,
    sill: false,
    ledge: 3.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-57-amsterdam",
  name: "Stettineiland 57",
  description: "De gevel aan de waterzijde is circa 4,81 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2019/04/16/TMX7316010203-001129/pano_0001_001110/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
