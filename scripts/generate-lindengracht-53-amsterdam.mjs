// Lindengracht 53 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177567",
  origin: [120895.86,488166.12],
  groundHeight: 43.348,
  groundSamplePoints: [[-0.34,5.637],[-1.495,6.469],[-2.436,6.273],[-0.555,6.665]],
  groundNapM: 0.358,
  parts: [
  {
    vertices: [
      [2.887,-3.636,-0.55],
      [-0.842,-4.557,-0.55],
      [-2.886,3.739,-0.55],
      [0.875,4.523,-0.55],
      [-0.906,4.151,-0.55],
      [1.197,-4.053,-0.55],
      [0.875,4.523,9.35],
      [-0.906,4.151,11.84],
      [-2.886,3.739,9.089],
      [-0.842,-4.557,9.052],
      [2.887,-3.636,9.524],
      [1.197,-4.053,11.909],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [4,5,1],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [9,2,1],
      [2,9,8],
      [2,8,4],
      [7,4,8],
      [3,6,0],
      [10,0,6],
      [10,5,0],
      [5,10,11],
      [9,1,5],
      [5,11,9],
      [6,7,10],
      [11,10,7],
      [8,11,7],
      [11,8,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.876,4.512],[-2.886,3.727]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.62,0.72],[4.7,6.61,0.58],[7.51,9.42,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.06,
    sill: true,
    ledge: 4.14,
  },
  {
    line: [[-0.841,-4.567],[2.888,-3.647]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.67,0.72],[4.75,6.7,0.58],[7.6,9.55,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindengracht-53-amsterdam",
  name: "Lindengracht 53 (Amsterdam)",
  description: "Lindengracht 53 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2023/02/06/TMX7316010203-002961/pano_0017_000048/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004184?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
