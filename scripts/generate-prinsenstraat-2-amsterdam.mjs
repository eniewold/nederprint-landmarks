// Prinsenstraat 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177545",
  origin: [120972.95,487879.0],
  groundHeight: 44.391,
  groundSamplePoints: [[-2.016,-3.637],[-0.861,-4.252],[-3.172,-3.022],[-2.51,-4.564]],
  groundNapM: 1.401,
  parts: [
  {
    vertices: [
      [-0.882,3.733,-0.55],
      [3.678,1.165,-0.55],
      [0.928,-3.667,-0.55],
      [-3.694,-1.208,-0.55],
      [3.678,1.165,6.268],
      [-0.882,3.733,5.984],
      [0.928,-3.667,6.272],
      [-3.694,-1.208,5.989],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.693,-1.215],[0.929,-3.675]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.1,0.568],[4.18,5.36,0.568]],
    depth: 0.41,
    arch: 0.35,
    crown: 6.0,
    sill: true,
    ledge: 3.62,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsenstraat-2-amsterdam",
  name: "Prinsenstraat 2 (Amsterdam)",
  description: "Prinsenstraat 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2023/02/27/TMX7316010203-002985/pano_0023_000064/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004582?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
