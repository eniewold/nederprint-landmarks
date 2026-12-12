// Pand bij Polygoongracht (248108) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012248108",
  origin: [128722.44,485427.07],
  groundHeight: 44.627,
  groundSamplePoints: [[-1.582,-1.792],[-1.013,-2.294],[-2.151,-1.291],[-2.276,-2.58]],
  groundNapM: 1.637,
  parts: [
  {
    vertices: [
      [-1.828,0.219,-0.55],
      [-0.451,1.78,-0.55],
      [1.821,-0.224,-0.55],
      [0.448,-1.785,-0.55],
      [-0.451,1.78,2.491],
      [-1.828,0.219,2.519],
      [1.821,-0.224,2.51],
      [0.448,-1.785,2.537],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.827,0.223],[0.448,-1.782]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.84,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-polygoongracht-248108-amsterdam",
  name: "Pand bij Polygoongracht (248108)",
  description: "De gevel aan de waterzijde is circa 3,03 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000603/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
