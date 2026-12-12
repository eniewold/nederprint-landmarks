// Bloemgracht 83 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169087",
  origin: [120452.69,487489.85],
  groundHeight: 43.4,
  groundSamplePoints: [[-5.269,18.862],[-6.444,18.42],[-4.094,19.303],[-5.638,19.845]],
  groundNapM: 0.41,
  sourceNote: "BAG-contour omvat de open achtertuin. Straathuis en vrijstaand tuinhuis volgen de 3DBAG- en AHN-dakvlakken en beslaan samen ongeveer 27 procent van het perceel.",
  heightCheck: {"samples":135,"delta":[0.19,0.26,0.32],"roofFraction":0.433,"measured":15.89,"model":15.89},
  courts: 0,
  voids: "Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 168 m².",
  parts: [
  {
    vertices: [
      [-4.794,17.598,17.19],
      [-0.9882,7.4694,16.9952],
      [-2.444,18.481,12.85],
      [-2.444,18.481,-0.55],
      [-0.9882,7.4694,-0.55],
      [-4.794,17.598,-0.55],
      [1.4427,8.1371,12.6511],
      [1.4427,8.1371,-0.55],
      [-1.0943,7.4402,16.8108],
      [-1.0943,7.4402,-0.55],
      [-7.144,16.715,12.96],
      [-7.144,16.715,-0.55],
      [-3.3316,6.5996,12.7837],
      [-3.3316,6.5996,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,2,1],
      [4,3,7],
      [8,1,0],
      [5,4,9],
      [0,10,8],
      [9,11,5],
      [12,8,10],
      [11,9,13],
      [3,5,2],
      [2,5,0],
      [4,7,1],
      [1,7,6],
      [7,3,6],
      [6,3,2],
      [9,4,8],
      [8,4,1],
      [5,11,0],
      [0,11,10],
      [11,13,10],
      [10,13,12],
      [13,9,12],
      [12,9,8],
    ]
  },
  {
    vertices: [
      [1.4528,-10.9383,2.611],
      [-1.7865,-11.5999,2.3718],
      [1.81,-13.1115,3.6046],
      [1.81,-13.1115,-0.55],
      [-1.7865,-11.5999,-0.55],
      [1.4528,-10.9383,-0.55],
      [-0.8778,-14.0894,3.5908],
      [-0.8778,-14.0894,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,2,1],
      [4,3,7],
      [3,5,2],
      [2,5,0],
      [5,4,0],
      [0,4,1],
      [4,7,1],
      [1,7,6],
      [7,3,6],
      [6,3,2],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.444,18.481],[-7.144,16.715]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.78,0.72],[4.86,7.02,0.58],[7.92,10.09,0.58],[10.99,13.15,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.79,
    sill: true,
    ledge: 4.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemgracht-83-amsterdam",
  name: "Bloemgracht 83",
  description: "De gevel aan de waterzijde is circa 5,02 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00667/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
