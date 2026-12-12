// J.M. van der Meylaan 16 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012063636",
  origin: [124765.59,486761.65],
  groundHeight: 44.555,
  groundSamplePoints: [[0.047,-6.628],[1.427,-6.618],[-1.333,-6.637],[0.054,-7.677]],
  groundNapM: 1.565,
  parts: [
  {
    vertices: [
      [2.799,-5.254,-0.55],
      [-2.72,-5.292,-0.55],
      [-2.801,5.262,-0.55],
      [2.718,5.299,-0.55],
      [2.789,-3.924,-0.55],
      [-2.733,-3.603,-0.55],
      [-2.733,-3.603,5.998],
      [-2.733,-3.603,3.678],
      [2.789,-3.924,3.356],
      [2.789,-3.924,6.011],
      [-2.72,-5.292,3.444],
      [-2.801,5.262,6.01],
      [2.718,5.299,6.024],
      [2.799,-5.254,3.171],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [5,4,1],
      [9,7,8],
      [7,9,6],
      [10,5,1],
      [5,10,7],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [3,12,8],
      [8,4,3],
      [9,8,12],
      [2,11,3],
      [12,3,11],
      [13,1,0],
      [1,13,10],
      [4,8,13],
      [13,0,4],
      [6,9,12],
      [12,11,6],
      [7,10,8],
      [13,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.722,-5.296],[2.798,-5.259]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.62,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "j-m-van-der-meylaan-16-amsterdam",
  name: "J.M. van der Meylaan 16",
  description: "De gevel aan de waterzijde is circa 5,52 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/05/10/TMX7316010203-002136/pano_0000_000071/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
