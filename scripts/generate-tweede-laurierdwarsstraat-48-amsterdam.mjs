// Tweede Laurierdwarsstraat 48 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174721",
  origin: [120403.65,487194.76],
  groundHeight: 43.86,
  groundSamplePoints: [[-4.685,-1.887],[-5.062,-0.961],[-4.308,-2.814],[-5.658,-2.283]],
  groundNapM: 0.87,
  parts: [
  {
    vertices: [
      [4.2,-0.534,-0.55],
      [-2.68,-3.244,-0.55],
      [-4.189,0.46,-0.55],
      [2.631,3.235,-0.55],
      [-2.68,-3.244,10.907],
      [4.2,-0.534,10.918],
      [2.631,3.235,10.879],
      [-4.189,0.46,10.869],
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
    line: [[4.2,-0.521],[2.631,3.249]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.4,0.72],[4.59,6.89,0.65],[7.9,10.21,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 10.85,
    sill: false,
    ledge: 3.92,
  },
  {
    line: [[-4.189,0.474],[-2.681,-3.231]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.4,0.72],[4.59,6.89,0.65],[7.9,10.2,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-laurierdwarsstraat-48-amsterdam",
  name: "Tweede Laurierdwarsstraat 48 (Amsterdam)",
  description: "Tweede Laurierdwarsstraat 48 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01365/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002585?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
