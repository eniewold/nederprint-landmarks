// Pand bij Nieuwe Vaart (191701) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012191701",
  origin: [124607.5,486721.49],
  groundHeight: 44.372,
  groundSamplePoints: [[0.02,-2.608],[-0.579,-2.614],[0.62,-2.603],[0.03,-3.658]],
  groundNapM: 1.382,
  parts: [
  {
    vertices: [
      [1.209,-1.244,-0.55],
      [-1.189,-1.265,-0.55],
      [-1.21,1.255,-0.55],
      [1.19,1.276,-0.55],
      [1.209,-1.244,2.566],
      [1.19,1.276,2.446],
      [-1.21,1.255,2.507],
      [-1.189,-1.265,2.627],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,0],
      [4,0,5],
      [2,6,5],
      [5,3,2],
      [6,2,1],
      [1,7,6],
      [4,1,0],
      [1,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.191,-1.269],[1.208,-1.248]],
    margin: 0.19,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.89,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-nieuwe-vaart-191701-amsterdam",
  name: "Pand bij Nieuwe Vaart (191701)",
  description: "De gevel aan de waterzijde is circa 2,4 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/05/10/TMX7316010203-002135/pano_0000_000878/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
