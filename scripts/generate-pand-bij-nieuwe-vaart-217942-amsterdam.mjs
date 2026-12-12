// Pand bij Nieuwe Vaart (217942) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012217942",
  origin: [124210.93,486715.94],
  groundHeight: 43.821,
  groundSamplePoints: [[0.016,-3.226],[-0.815,-3.232],[0.847,-3.221],[0.023,-4.276]],
  groundNapM: 0.831,
  parts: [
  {
    vertices: [
      [1.642,1.916,-0.55],
      [1.667,-1.855,-0.55],
      [-1.655,-1.879,-0.55],
      [-1.682,1.871,-0.55],
      [-1.655,-1.879,3.552],
      [1.667,-1.855,3.546],
      [-1.682,1.871,3.541],
      [1.642,1.916,3.535],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,2,1],
      [2,5,4],
      [6,3,2],
      [2,4,6],
      [3,6,7],
      [7,0,3],
      [0,7,1],
      [5,1,7],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.655,-1.888],[1.668,-1.865]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.87,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.51,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-nieuwe-vaart-217942-amsterdam",
  name: "Pand bij Nieuwe Vaart (217942)",
  description: "De gevel aan de waterzijde is circa 3,32 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000207/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
