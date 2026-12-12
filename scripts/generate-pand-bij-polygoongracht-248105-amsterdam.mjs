// Pand bij Polygoongracht (248105) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012248105",
  origin: [128750.82,485402.11],
  groundHeight: 44.63,
  groundSamplePoints: [[-1.575,-1.793],[-2.144,-1.292],[-1.006,-2.294],[-2.269,-2.581]],
  groundNapM: 1.64,
  parts: [
  {
    vertices: [
      [1.827,-0.221,-0.55],
      [0.455,-1.785,-0.55],
      [-1.822,0.218,-0.55],
      [-0.446,1.779,-0.55],
      [0.455,-1.785,2.601],
      [1.827,-0.221,2.648],
      [-0.446,1.779,2.641],
      [-1.822,0.218,2.594],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.822,0.222],[0.455,-1.781]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,1.93,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-polygoongracht-248105-amsterdam",
  name: "Pand bij Polygoongracht (248105)",
  description: "De gevel aan de waterzijde is circa 3,03 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000607/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
