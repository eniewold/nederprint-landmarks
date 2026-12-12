// Pand bij Prinseneilandsgracht (177319) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177319",
  origin: [120913.44,488793.02],
  groundHeight: 44.333,
  groundSamplePoints: [[-2.243,0.17],[-2.281,-0.328],[-2.204,0.669],[-3.289,0.251]],
  groundNapM: 1.343,
  courts: 0,
  parts: [
  {
    vertices: [
      [0.819,-1.065,1.29],
      [0.972,0.928,1.29],
      [-0.821,1.066,1.29],
      [-0.974,-0.927,1.29],
      [-0.974,-0.927,-0.55],
      [0.819,-1.065,-0.55],
      [0.972,0.928,-0.55],
      [-0.821,1.066,-0.55],
    ],
    faces: [
      [2,3,1],
      [0,1,3],
      [4,5,0],
      [0,3,4],
      [1,0,5],
      [5,6,1],
      [2,1,6],
      [6,7,2],
      [7,4,3],
      [3,2,7],
      [4,7,6],
      [6,5,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.82,1.064],[-0.973,-0.93]],
    margin: 0.12,
    bays: 1,
    entrance: -1,
    storeys: [[0.1,1.02,0.76]],
    depth: 0.14,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-prinseneilandsgracht-177319-amsterdam",
  name: "Pand bij Prinseneilandsgracht (177319)",
  description: "Kleine kast op de kade met een verdiept deurpaneel. De deurindeling is vereenvoudigd.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000242/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
