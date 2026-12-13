// Nieuwe Jonkerstraat 21 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181797",
  origin: [121982.11,487412.64],
  groundHeight: 44.696,
  groundSamplePoints: [[-3.445,-3.765],[-4.316,-2.958],[-2.574,-4.572],[-4.158,-4.536]],
  groundNapM: 1.706,
  parts: [
  {
    vertices: [
      [0.65,4.37,-0.55],
      [4.342,1.156,-0.55],
      [-0.786,-4.385,-0.55],
      [-4.271,-1.156,-0.55],
      [4.342,1.156,8.931],
      [1.28,3.821,-0.55],
      [-3.69,-1.694,-0.55],
      [-3.69,-1.694,8.895],
      [-0.786,-4.385,8.895],
      [-4.271,-1.156,10.41],
      [0.65,4.37,10.528],
      [1.28,3.821,8.93],
    ],
    faces: [
      [5,1,2],
      [5,3,0],
      [6,5,2],
      [3,5,6],
      [7,6,2],
      [2,8,7],
      [7,3,6],
      [3,7,9],
      [1,4,8],
      [8,2,1],
      [9,0,3],
      [0,9,10],
      [5,11,1],
      [4,1,11],
      [0,10,11],
      [11,5,0],
      [7,8,11],
      [4,11,8],
      [9,7,11],
      [11,10,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.27,-1.161],[-0.785,-4.389]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.74,0.514],[3.93,5.57,0.514],[6.58,8.22,0.514]],
    depth: 0.41,
    arch: 0,
    crown: 8.86,
    sill: false,
    ledge: 3.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-jonkerstraat-21-amsterdam",
  name: "Nieuwe Jonkerstraat 21 (Amsterdam)",
  description: "Nieuwe Jonkerstraat 21 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/12/15/TMX7316010203-002863/pano_0001_000012/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003909?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
