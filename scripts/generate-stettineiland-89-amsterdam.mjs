// Stettineiland 89 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249560",
  origin: [120506.72,489776.89],
  groundHeight: 42.582,
  groundSamplePoints: [[1.435,4.83],[-5.004,-0.559]],
  groundNapM: -0.408,
  parts: [
  {
    vertices: [
      [-5.754,2.442,-0.55],
      [-1.385,6.1,-0.55],
      [5.753,-2.433,-0.55],
      [1.384,-6.089,-0.55],
      [-0.237,-4.152,-0.55],
      [3.745,-0.033,-0.55],
      [-3.24,-0.562,-0.55],
      [1.133,3.089,-0.55],
      [1.133,3.089,13.788],
      [-1.385,6.1,10.233],
      [3.745,-0.033,10.207],
      [3.745,-0.033,8.039],
      [0.842,-2.602,10.094],
      [0.842,-2.602,8.055],
      [5.753,-2.433,8.109],
      [-5.754,2.442,10.218],
      [-3.24,-0.562,13.766],
      [-0.237,-4.152,8.072],
      [1.384,-6.089,8.128],
      [-0.237,-4.152,9.649],
    ],
    faces: [
      [6,0,1],
      [4,2,3],
      [5,6,7],
      [6,1,7],
      [2,4,5],
      [6,5,4],
      [1,9,7],
      [8,7,9],
      [7,8,11],
      [11,5,7],
      [10,11,8],
      [12,13,11],
      [11,10,12],
      [5,11,2],
      [14,2,11],
      [0,15,1],
      [9,1,15],
      [15,0,6],
      [6,16,15],
      [17,4,3],
      [3,18,17],
      [14,3,2],
      [3,14,18],
      [17,6,4],
      [17,19,16],
      [6,17,16],
      [13,12,19],
      [19,17,13],
      [9,15,16],
      [16,8,9],
      [14,11,13],
      [17,18,13],
      [14,13,18],
      [12,10,8],
      [16,19,12],
      [12,8,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.385,6.097],[-5.753,2.44]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.34,0.72],[4.53,6.77,0.65],[7.78,10.02,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.66,
    sill: false,
    ledge: 3.86,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-89-amsterdam",
  name: "Stettineiland 89",
  description: "De gevel aan de waterzijde is circa 5,7 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/04/24/TMX7316010203-000277/pano_0001_001519/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
