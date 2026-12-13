// Nieuwe Uilenburgerstraat 108–110 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182048",
  origin: [122071.38,487022.58],
  groundHeight: 44.825,
  groundSamplePoints: [[-3.354,4.8],[-0.407,6.851],[-6.302,2.75],[-3.954,5.662]],
  groundNapM: 1.835,
  parts: [
  {
    vertices: [
      [3.312,7.794,-0.55],
      [8.484,0.339,-0.55],
      [-3.372,-7.75,-0.55],
      [-8.48,-0.408,-0.55],
      [8.484,0.339,6.775],
      [3.312,7.794,6.828],
      [-3.372,-7.75,6.739],
      [-8.48,-0.408,6.791],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [6,2,1],
      [1,4,6],
      [3,7,0],
      [5,0,7],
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
    line: [[-3.371,-7.751],[8.484,0.338]],
    margin: 0.44,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,3.08,0.581],[4.27,6.07,0.581]],
    depth: 0.41,
    arch: 0,
    crown: 6.71,
    sill: false,
    ledge: 3.6,
  },
  {
    line: [[3.312,7.793],[-8.479,-0.409]],
    margin: 0.44,
    bays: 6,
    entrance: -1,
    storeys: [[0.53,3.1,0.582],[4.29,6.12,0.582]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-uilenburgerstraat-108110-amsterdam",
  name: "Nieuwe Uilenburgerstraat 108–110 (Amsterdam)",
  description: "Nieuwe Uilenburgerstraat 108–110 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 6 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_03801/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004683?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
