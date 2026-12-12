// Pand bij Nieuwe Vaart (191700) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012191700",
  origin: [124595.63,486721.37],
  groundHeight: 44.408,
  groundSamplePoints: [[0.003,-2.595],[0.604,-2.597],[-0.598,-2.592],[-0.002,-3.644]],
  groundNapM: 1.418,
  parts: [
  {
    vertices: [
      [-0.77,1.259,-0.55],
      [1.192,1.276,-0.55],
      [1.213,-1.245,-0.55],
      [-1.191,-1.258,-0.55],
      [-1.21,0.931,-0.55],
      [-0.814,0.899,-0.55],
      [1.213,-1.245,2.528],
      [1.192,1.276,2.426],
      [-1.21,0.931,2.43],
      [-1.191,-1.258,2.519],
      [-0.814,0.899,2.433],
      [-0.77,1.259,2.419],
    ],
    faces: [
      [5,1,2],
      [5,3,4],
      [1,5,0],
      [3,5,2],
      [1,7,2],
      [6,2,7],
      [8,4,3],
      [3,9,8],
      [9,3,2],
      [2,6,9],
      [4,8,5],
      [10,5,8],
      [11,0,5],
      [5,10,11],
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
    line: [[-1.193,-1.239],[1.211,-1.25]],
    margin: 0.19,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.83,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-nieuwe-vaart-191700-amsterdam",
  name: "Pand bij Nieuwe Vaart (191700)",
  description: "De gevel aan de waterzijde is circa 2,4 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/05/10/TMX7316010203-002135/pano_0000_000876/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
