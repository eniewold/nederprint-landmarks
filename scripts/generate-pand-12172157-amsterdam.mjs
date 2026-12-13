// Pand 12172157 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172157",
  origin: [120807.78,486563.54],
  groundHeight: 44.019,
  groundSamplePoints: [[2.354,2.408],[3.652,1.132],[1.057,3.684],[3.091,3.156]],
  groundNapM: 1.029,
  parts: [
  {
    vertices: [
      [-3.996,1.017,-0.55],
      [-1.187,3.983,-0.55],
      [4.002,-1.122,-0.55],
      [1.195,-3.976,-0.55],
      [-1.187,3.983,3.269],
      [-3.996,1.017,3.292],
      [4.002,-1.122,3.243],
      [1.195,-3.976,3.266],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[4.002,-1.107],[-1.187,3.998]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.57,0.559]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.997,1.032],[1.195,-3.961]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.59,0.554]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.195,-3.961],[4.002,-1.107]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.57,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172157-amsterdam",
  name: "Pand 12172157 (Amsterdam)",
  description: "Pand 12172157 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2023/01/30/TMX7316010203-002952/pano_0003_000642/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
