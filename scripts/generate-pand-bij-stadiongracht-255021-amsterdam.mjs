// Pand bij Stadiongracht (255021) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012255021",
  origin: [118750.25,484507.95],
  groundHeight: 43.689,
  groundSamplePoints: [[0.028,-2.733],[-0.791,-2.726],[0.848,-2.741],[0.019,-3.783]],
  groundNapM: 0.699,
  sourceNote: " Laag bijgebouw met een vereenvoudigde toegang.",
  courts: 0,
  parts: [
  {
    vertices: [
      [1.582,1.39,-0.55],
      [1.676,-1.389,-0.55],
      [-1.602,-1.36,-0.55],
      [-1.681,1.408,-0.55],
      [1.676,-1.389,2.232],
      [1.582,1.39,2.229],
      [-1.602,-1.36,2.251],
      [-1.681,1.408,2.249],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [4,2,1],
      [2,4,6],
      [3,7,5],
      [5,0,3],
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
    line: [[-1.599,-1.369],[1.679,-1.398]],
    margin: 0.12,
    bays: 1,
    entrance: 0,
    storeys: [[0.1,1.94,0.5643464329996374]],
    depth: 0.14,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-stadiongracht-255021-amsterdam",
  name: "Pand bij Stadiongracht (255021)",
  description: "De gevel aan de waterzijde is circa 3,28 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001966/pano_0000_000098/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
