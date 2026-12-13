// Plantage Lepellaan 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170828",
  origin: [122847.52,486367.37],
  groundHeight: 43.568,
  groundSamplePoints: [[-4.628,2.738],[-4.011,3.816],[-5.244,1.66],[-5.539,3.259]],
  groundNapM: 0.578,
  parts: [
  {
    vertices: [
      [2.229,-4.233,-0.55],
      [-4.691,-0.088,-0.55],
      [-2.226,4.223,-0.55],
      [4.673,0.092,-0.55],
      [-4.691,-0.088,9.519],
      [2.229,-4.233,9.776],
      [4.673,0.092,9.83],
      [-2.226,4.223,9.574],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[-2.223,4.224],[-4.688,-0.088]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.39,0.54],[4.47,6.22,0.54],[7.12,8.87,0.54]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.51,
    sill: true,
    ledge: 3.91,
  },
  {
    line: [[2.231,-4.232],[4.675,0.092]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.48,0.54],[4.56,6.38,0.54],[7.28,9.1,0.54]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "plantage-lepellaan-2-amsterdam",
  name: "Plantage Lepellaan 2 (Amsterdam)",
  description: "Plantage Lepellaan 2 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_01710/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004538?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
