// Admiraliteitstraat 42–56 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180770",
  origin: [123498.76,486838.62],
  groundHeight: 44.527,
  groundSamplePoints: [[-5.183,5.215],[-2.609,7.767],[-7.757,2.662],[-5.922,5.96]],
  groundNapM: 1.537,
  parts: [
  {
    vertices: [
      [0.913,9.359,-0.55],
      [9.372,0.836,-0.55],
      [-0.897,-9.348,-0.55],
      [-9.384,-0.85,-0.55],
      [9.372,0.836,12.314],
      [0.913,9.359,12.348],
      [-0.897,-9.348,12.351],
      [-9.384,-0.85,12.384],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [4,2,1],
      [2,4,6],
      [3,7,5],
      [5,0,3],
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
    line: [[0.916,9.361],[-9.381,-0.849]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.81,3.18,0.655],[4.37,6.22,0.65],[7.23,9.09,0.65],[10.1,11.95,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.31,
    sill: false,
    ledge: 3.42,
  },
  {
    line: [[-0.894,-9.347],[9.376,0.837]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.89,0.654],[4.08,5.93,0.65],[6.94,8.78,0.65],[9.79,11.64,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiraliteitstraat-4256-amsterdam",
  name: "Admiraliteitstraat 42–56 (Amsterdam)",
  description: "Admiraliteitstraat 42–56 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_01355/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000001546?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
