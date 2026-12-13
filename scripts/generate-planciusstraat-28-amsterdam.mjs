// Planciusstraat 28 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177057",
  origin: [120704.94,488732.51],
  groundHeight: 43.99,
  groundSamplePoints: [[-6.457,2.732],[-5.869,4.107],[-7.044,1.357],[-7.422,3.144]],
  groundNapM: 1.0,
  parts: [
  {
    vertices: [
      [4.22,-4.868,-0.55],
      [-6.389,-0.547,-0.55],
      [-4.038,4.955,-0.55],
      [6.375,0.41,-0.55],
      [5.221,0.913,-0.55],
      [3.137,-4.427,-0.55],
      [6.375,0.41,14.497],
      [5.221,0.913,18.179],
      [-6.389,-0.547,17.717],
      [3.137,-4.427,18.141],
      [4.22,-4.868,14.718],
      [-4.038,4.955,17.764],
    ],
    faces: [
      [5,3,0],
      [4,5,1],
      [1,2,4],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,0],
      [10,0,6],
      [8,2,1],
      [2,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,9],
      [9,10,6],
      [8,9,7],
      [7,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.219,-4.871],[6.374,0.407]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,4.11,0.61],[5.3,8.09,0.61],[8.54,11.34,0.61],[12.34,15.13,0.61]],
    depth: 0.41,
    arch: 0,
    crown: 16.05,
    sill: false,
    ledge: 4.35,
  },
  {
    line: [[-4.04,4.952],[-6.39,-0.549]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.8,0.632],[3.99,5.8,0.632],[6.81,8.61,0.632],[9.62,11.43,0.632],[12.44,14.25,0.632],[15.26,17.07,0.632]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "planciusstraat-28-amsterdam",
  name: "Planciusstraat 28 (Amsterdam)",
  description: "Planciusstraat 28 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_01168/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004394?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
