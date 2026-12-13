// Eerste Egelantiersdwarsstraat 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012253935",
  origin: [120722.63,487828.05],
  groundHeight: 43.505,
  groundSamplePoints: [[5.224,1.77],[4.48,3.929],[5.968,-0.39],[6.217,2.111]],
  groundNapM: 0.515,
  parts: [
  {
    vertices: [
      [-2.495,-5.57,-0.55],
      [-5.464,2.873,-0.55],
      [2.461,5.656,-0.55],
      [4.016,1.222,-0.55],
      [5.436,-2.981,-0.55],
      [-2.495,-5.57,11.183],
      [5.436,-2.981,11.218],
      [4.016,1.222,11.236],
      [2.461,5.656,11.255],
      [-5.464,2.873,11.219],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [1,3,0],
      [5,0,4],
      [4,6,5],
      [3,7,6],
      [6,4,3],
      [2,8,7],
      [7,3,2],
      [1,9,2],
      [8,2,9],
      [5,1,0],
      [1,5,9],
      [7,8,9],
      [5,6,7],
      [7,9,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.435,-2.989],[2.46,5.649]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.61,0.658],[3.8,5.38,0.65],[6.39,7.96,0.65],[8.97,10.54,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.18,
    sill: false,
    ledge: 3.13,
  },
  {
    line: [[-5.466,2.866],[-2.496,-5.578]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.61,0.651],[3.8,5.36,0.65],[6.37,7.94,0.65],[8.95,10.51,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-egelantiersdwarsstraat-4-amsterdam",
  name: "Eerste Egelantiersdwarsstraat 4 (Amsterdam)",
  description: "Eerste Egelantiersdwarsstraat 4 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00659/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002539?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
