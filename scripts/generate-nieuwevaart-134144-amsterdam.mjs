// Nieuwevaart 134–144 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170342",
  origin: [122947.14,486971.04],
  groundHeight: 44.291,
  groundSamplePoints: [[3.484,5.872],[6.576,4.035],[0.392,7.709],[4.02,6.775]],
  groundNapM: 1.301,
  parts: [
  {
    vertices: [
      [-3.388,8.396,-0.55],
      [8.98,1.048,-0.55],
      [3.923,-7.464,-0.55],
      [0.573,-5.469,-0.55],
      [-0.413,-7.126,-0.55],
      [-0.846,-6.829,-0.55],
      [-0.95,-7.018,-0.55],
      [-3.336,-5.598,-0.55],
      [-6.167,-3.914,-0.55],
      [-5.09,-2.101,-0.55],
      [-8.44,-0.107,-0.55],
      [8.98,1.048,15.54],
      [-3.388,8.396,15.558],
      [-8.44,-0.107,15.542],
      [-5.09,-2.101,15.537],
      [-6.167,-3.914,15.534],
      [-3.336,-5.598,15.529],
      [0.573,-5.469,15.529],
      [3.923,-7.464,15.524],
      [-0.413,-7.126,15.526],
      [-0.846,-6.829,15.526],
      [-0.95,-7.018,15.526],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [5,6,7],
      [7,8,9],
      [9,10,0],
      [9,1,3],
      [3,5,7],
      [1,9,0],
      [9,3,7],
      [0,12,11],
      [11,1,0],
      [13,0,10],
      [0,13,12],
      [14,10,9],
      [10,14,13],
      [15,9,8],
      [9,15,14],
      [16,8,7],
      [8,16,15],
      [18,3,2],
      [3,18,17],
      [1,11,18],
      [18,2,1],
      [3,17,19],
      [19,4,3],
      [20,5,4],
      [4,19,20],
      [21,7,6],
      [7,21,16],
      [5,20,21],
      [21,6,5],
      [14,15,16],
      [12,13,14],
      [18,11,17],
      [20,19,17],
      [16,21,20],
      [12,14,11],
      [17,11,14],
      [16,20,17],
      [16,17,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.979,1.037],[-3.39,8.386]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.94,0.72],[4.13,6.05,0.65],[7.06,8.99,0.65],[10.0,11.93,0.65],[12.94,14.86,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.5,
    sill: false,
    ledge: 3.46,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwevaart-134144-amsterdam",
  name: "Nieuwevaart 134–144",
  description: "De gevel aan de waterzijde is circa 14,39 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000041/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
