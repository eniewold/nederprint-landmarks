// IJburglaan 1608 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012147172",
  origin: [128848.43,484813.69],
  groundHeight: 45.215,
  groundSamplePoints: [[-1.873,-2.211],[-0.372,-3.481],[-3.375,-0.942],[-2.551,-3.013]],
  groundNapM: 2.225,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.952,3.684,-0.55],
      [4.01,-1.36,-0.55],
      [2.001,-3.72,-0.55],
      [-4.003,1.36,-0.55],
      [-2.252,3.417,-0.55],
      [-2.197,3.372,-0.55],
      [2.001,-3.72,3.524],
      [4.01,-1.36,3.532],
      [-2.252,3.417,3.523],
      [-4.003,1.36,3.516],
      [-2.197,3.372,3.523],
      [-1.952,3.684,3.524],
    ],
    faces: [
      [5,1,2],
      [5,3,4],
      [1,5,0],
      [3,5,2],
      [1,7,6],
      [6,2,1],
      [9,4,3],
      [4,9,8],
      [9,3,2],
      [2,6,9],
      [4,8,10],
      [10,5,4],
      [10,0,5],
      [0,10,11],
      [0,11,1],
      [7,1,11],
      [9,6,10],
      [10,8,9],
      [7,11,10],
      [7,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.004,1.359],[2.001,-3.72]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.84,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.48,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-1608-amsterdam",
  name: "IJburglaan 1608",
  description: "De gevel aan de waterzijde is circa 7,86 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
