// Utrechtsedwarsstraat 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177847",
  origin: [121580.54,486021.61],
  groundHeight: 43.846,
  groundSamplePoints: [[1.284,-3.916],[-0.472,-4.455],[3.04,-3.376],[1.592,-4.919]],
  groundNapM: 0.856,
  parts: [
  {
    vertices: [
      [4.399,-1.533,-0.55],
      [-2.626,-3.691,-0.55],
      [-4.295,2.245,-0.55],
      [3.081,3.147,-0.55],
      [-2.626,-3.691,9.807],
      [4.399,-1.533,9.928],
      [3.081,3.147,9.866],
      [-4.295,2.245,9.728],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.625,-3.704],[4.399,-1.546]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.5,0.564],[4.58,6.41,0.564],[7.31,9.14,0.564]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.78,
    sill: true,
    ledge: 4.02,
  },
  {
    line: [[3.082,3.134],[-4.295,2.232]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.47,0.57],[4.55,6.36,0.57],[7.26,9.07,0.57]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "utrechtsedwarsstraat-5-amsterdam",
  name: "Utrechtsedwarsstraat 5 (Amsterdam)",
  description: "Utrechtsedwarsstraat 5 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01451/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005178?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
