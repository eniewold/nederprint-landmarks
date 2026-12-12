// Witte Klok 15 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012111337",
  origin: [115152.16,485985.02],
  groundHeight: 42.193,
  groundSamplePoints: [[1.432,-4.48],[-0.109,-4.975],[2.973,-3.985],[1.753,-5.479]],
  groundNapM: -0.797,
  parts: [
  {
    vertices: [
      [-4.085,2.221,-0.55],
      [2.027,4.187,-0.55],
      [4.101,-2.198,-0.55],
      [-2.063,-4.178,-0.55],
      [-3.073,-0.985,-0.55],
      [3.06,1.006,-0.55],
      [-4.085,2.221,2.905],
      [-3.073,-0.985,5.187],
      [2.027,4.187,2.921],
      [3.06,1.006,5.191],
      [-2.063,-4.178,2.952],
      [4.101,-2.198,2.943],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [0,6,1],
      [8,1,6],
      [1,8,5],
      [9,5,8],
      [10,4,3],
      [4,10,7],
      [11,3,2],
      [3,11,10],
      [5,9,11],
      [11,2,5],
      [6,7,9],
      [9,8,6],
      [7,10,11],
      [11,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.063,-4.185],[4.101,-2.204]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.61,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "witte-klok-15-amsterdam",
  name: "Witte Klok 15",
  description: "De gevel aan de waterzijde is circa 6,47 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000386/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
