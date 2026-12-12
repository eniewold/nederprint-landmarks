// Johan Coltermanpad 20 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239322",
  origin: [115312.55,488171.64],
  groundHeight: 42.29,
  groundSamplePoints: [[-0.043,7.852],[1.509,7.89],[-1.596,7.814],[-0.069,8.902]],
  groundNapM: -0.7,
  parts: [
  {
    vertices: [
      [3.099,6.583,-0.55],
      [3.111,6.071,-0.55],
      [2.869,6.066,-0.55],
      [3.088,-6.466,-0.55],
      [-2.842,-6.581,-0.55],
      [-3.112,6.43,-0.55],
      [3.043,-3.897,-0.55],
      [-2.897,-3.888,-0.55],
      [3.111,6.071,8.885],
      [3.099,6.583,8.891],
      [2.869,6.066,8.889],
      [-3.112,6.43,8.99],
      [3.043,-3.897,8.791],
      [3.043,-3.897,3.152],
      [-2.842,-6.581,3.181],
      [3.088,-6.466,3.153],
      [-2.897,-3.888,3.18],
      [-2.897,-3.888,8.888],
    ],
    faces: [
      [0,1,2],
      [6,3,4],
      [2,5,0],
      [7,6,4],
      [5,2,7],
      [6,7,2],
      [0,9,8],
      [8,1,0],
      [8,2,1],
      [2,8,10],
      [5,11,9],
      [9,0,5],
      [2,10,13],
      [13,6,2],
      [12,13,10],
      [15,4,3],
      [4,15,14],
      [6,13,3],
      [15,3,13],
      [16,5,7],
      [16,17,11],
      [5,16,11],
      [12,16,13],
      [16,12,17],
      [16,7,4],
      [4,14,16],
      [9,11,10],
      [10,8,9],
      [17,12,10],
      [17,10,11],
      [15,13,14],
      [16,14,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.095,6.579],[-3.115,6.426]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.74,0.72],[3.93,5.57,0.65],[6.58,8.23,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.87,
    sill: false,
    ledge: 3.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "johan-coltermanpad-20-amsterdam",
  name: "Johan Coltermanpad 20",
  description: "De gevel aan de waterzijde is circa 6,21 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/08/20/TMX7316010203-001883/pano_0001_003860/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
