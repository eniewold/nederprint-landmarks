// Pand 12181512 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181512",
  origin: [122467.4,486785.36],
  groundHeight: 43.948,
  groundSamplePoints: [[-2.32,1.388],[-1.897,2.095],[-2.744,0.681],[-3.221,1.928]],
  groundNapM: 0.958,
  parts: [
  {
    vertices: [
      [-1.614,-0.513,-0.55],
      [-1.805,-0.365,-0.55],
      [-0.315,2.121,-0.55],
      [2.0,0.732,-0.55],
      [0.31,-2.088,-0.55],
      [-1.815,-0.822,-0.55],
      [0.31,-2.088,2.813],
      [2.0,0.732,2.815],
      [-1.805,-0.365,2.754],
      [-1.614,-0.513,2.759],
      [-0.315,2.121,2.756],
      [-1.815,-0.822,2.759],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,0],
      [3,0,2],
      [3,7,6],
      [6,4,3],
      [8,1,0],
      [0,9,8],
      [8,2,1],
      [2,8,10],
      [2,10,3],
      [7,3,10],
      [11,5,4],
      [4,6,11],
      [9,0,5],
      [5,11,9],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.315,2.108],[-2.01,-0.72]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.09,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.309,-2.101],[1.975,0.734]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.13,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181512-amsterdam",
  name: "Pand 12181512 (Amsterdam)",
  description: "Pand 12181512 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/03/18/TMX7316010203-002047/pano_0000_000601/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
