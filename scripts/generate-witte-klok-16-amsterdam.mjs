// Witte Klok 16 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012138204",
  origin: [115158.23,485986.98],
  groundHeight: 42.153,
  groundSamplePoints: [[1.433,-4.489],[2.928,-4.008],[-0.061,-4.969],[1.754,-5.488]],
  groundNapM: -0.837,
  courts: 0,
  parts: [
  {
    vertices: [
      [-4.043,2.227,-0.55],
      [2.005,4.171,-0.55],
      [4.009,-2.237,-0.55],
      [-1.969,-4.158,-0.55],
      [-3.011,-0.952,-0.55],
      [3.009,0.96,-0.55],
      [-4.043,2.227,2.956],
      [-3.011,-0.952,5.233],
      [4.009,-2.237,2.98],
      [3.009,0.96,5.238],
      [2.005,4.171,2.946],
      [-1.969,-4.158,2.961],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [5,9,8],
      [8,2,5],
      [0,6,10],
      [10,1,0],
      [1,10,5],
      [9,5,10],
      [11,4,3],
      [4,11,7],
      [11,3,2],
      [2,8,11],
      [6,7,9],
      [9,10,6],
      [9,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.969,-4.164],[4.009,-2.243]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.64,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "witte-klok-16-amsterdam",
  name: "Witte Klok 16",
  description: "De gevel aan de waterzijde is circa 6,28 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000386/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
