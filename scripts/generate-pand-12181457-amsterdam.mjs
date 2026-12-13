// Pand 12181457 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181457",
  origin: [122790.53,486214.75],
  groundHeight: 42.95,
  groundSamplePoints: [[-0.975,3.129],[-2.518,2.647],[0.568,3.611],[-1.288,4.131]],
  groundNapM: -0.04,
  parts: [
  {
    vertices: [
      [-3.661,0.877,-0.55],
      [2.51,2.804,-0.55],
      [3.661,-0.884,-0.55],
      [-2.51,-2.811,-0.55],
      [2.51,2.804,3.263],
      [-3.661,0.877,3.272],
      [3.661,-0.884,2.775],
      [-2.51,-2.811,2.784],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.513,2.804],[-3.659,0.877]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.55,0.663]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.508,-2.81],[3.664,-0.883]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.16,0.663]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181457-amsterdam",
  name: "Pand 12181457 (Amsterdam)",
  description: "Pand 12181457 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/26/TMX7316010203-002030/pano_0000_000075/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
