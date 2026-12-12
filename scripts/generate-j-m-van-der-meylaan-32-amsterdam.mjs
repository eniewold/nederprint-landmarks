// J.M. van der Meylaan 32 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012114859",
  origin: [124884.15,486762.58],
  groundHeight: 45.043,
  groundSamplePoints: [[0.058,-6.628],[1.568,-6.618],[-1.452,-6.637],[0.065,-7.677]],
  groundNapM: 2.053,
  courts: 0,
  parts: [
  {
    vertices: [
      [3.07,-5.254,-0.55],
      [-2.969,-5.293,-0.55],
      [-3.062,5.259,-0.55],
      [2.979,5.311,-0.55],
      [3.062,-4.27,-0.55],
      [-2.985,-3.505,-0.55],
      [-2.985,-3.505,5.532],
      [-2.985,-3.505,2.934],
      [3.062,-4.27,2.935],
      [3.062,-4.27,5.529],
      [-2.969,-5.293,2.918],
      [-3.062,5.259,5.54],
      [2.979,5.311,5.537],
      [3.07,-5.254,2.926],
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
      [2,11,12],
      [12,3,2],
      [10,1,0],
      [0,13,10],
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
    line: [[-2.971,-5.297],[3.069,-5.258]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.24,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "j-m-van-der-meylaan-32-amsterdam",
  name: "J.M. van der Meylaan 32",
  description: "De gevel aan de waterzijde is circa 6,04 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
