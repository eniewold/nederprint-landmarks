// Cissy van Marxveldtstraat 15 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012114855",
  origin: [115693.04,488177.86],
  groundHeight: 42.291,
  groundSamplePoints: [[0.194,5.21],[2.193,5.25],[-1.806,5.171],[0.173,6.26]],
  groundNapM: -0.699,
  parts: [
  {
    vertices: [
      [-3.782,3.78,-0.55],
      [4.218,3.939,-0.55],
      [4.322,-1.29,-0.55],
      [2.323,-1.331,-0.55],
      [2.382,-4.331,-0.55],
      [-3.618,-4.449,-0.55],
      [2.333,-1.837,-0.55],
      [-3.678,-1.443,-0.55],
      [2.284,-1.83,-0.55],
      [4.218,3.939,5.638],
      [-3.782,3.78,5.753],
      [2.293,-1.055,5.603],
      [2.293,-1.055,2.915],
      [2.284,-1.83,2.914],
      [2.284,-1.83,5.593],
      [2.323,-1.331,5.599],
      [4.322,-1.29,5.57],
      [-3.678,-1.443,3.049],
      [-3.618,-4.449,3.045],
      [2.382,-4.331,2.909],
      [-3.678,-1.443,5.685],
      [2.333,-1.837,2.913],
    ],
    faces: [
      [8,4,5],
      [3,7,0],
      [3,1,2],
      [4,8,6],
      [1,3,0],
      [7,8,5],
      [8,7,3],
      [0,10,9],
      [9,1,0],
      [14,12,13],
      [12,14,11],
      [3,15,13],
      [13,8,3],
      [14,13,15],
      [1,9,16],
      [16,2,1],
      [18,7,5],
      [7,18,17],
      [19,5,4],
      [5,19,18],
      [11,17,12],
      [17,11,20],
      [16,3,2],
      [3,16,15],
      [8,13,21],
      [21,6,8],
      [6,21,19],
      [19,4,6],
      [17,0,7],
      [17,20,10],
      [0,17,10],
      [17,18,13],
      [13,12,17],
      [19,21,13],
      [19,13,18],
      [16,9,11],
      [11,14,15],
      [10,20,11],
      [11,15,16],
      [10,11,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.22,3.94],[-3.779,3.781]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.53,0.72],[3.72,4.98,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.62,
    sill: false,
    ledge: 3.05,
  },
];

await canalBuilding(survey, facades, {
  slug: "cissy-van-marxveldtstraat-15-amsterdam",
  name: "Cissy van Marxveldtstraat 15",
  description: "De gevel aan de waterzijde is circa 8,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2018/07/09/TMX7316010203-000831/pano_0000_005139/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
