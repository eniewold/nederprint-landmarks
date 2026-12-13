// Eerste Leliedwarsstraat 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172616",
  origin: [120644.59,487691.59],
  groundHeight: 43.61,
  groundSamplePoints: [[-6.82,-2.23],[-7.162,-1.267],[-6.478,-3.194],[-7.809,-2.581]],
  groundNapM: 0.62,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-5.2343,-1.4493,9.7306],
      [-4.9041,-3.6939,9.1028],
      [-4.1152,-3.4383,10.2217],
      [-4.1152,-3.4383,-0.55],
      [-4.9041,-3.6939,-0.55],
      [-5.2343,-1.4493,-0.55],
      [-4.9354,-0.1817,10.6895],
      [-5.2343,-1.4493,10.6411],
      [-4.1152,-3.4383,10.5448],
      [-4.9354,-0.1817,-0.55],
      [-6.2721,0.1603,9.1593],
      [-6.2721,0.1603,-0.55],
      [4.7772,3.7059,10.6683],
      [-5.169,0.5136,10.7228],
      [-5.169,0.5136,-0.55],
      [4.7772,3.7059,-0.55],
      [6.2329,-0.1234,10.4941],
      [6.2329,-0.1234,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,7,8],
      [3,5,9],
      [10,1,0],
      [5,4,11],
      [12,13,6],
      [9,14,15],
      [10,6,13],
      [14,9,11],
      [0,6,10],
      [11,9,5],
      [8,12,6],
      [9,15,3],
      [16,12,8],
      [3,15,17],
      [4,3,1],
      [1,3,2],
      [6,0,7],
      [0,2,7],
      [7,2,8],
      [11,4,10],
      [10,4,1],
      [15,14,12],
      [12,14,13],
      [14,11,13],
      [13,11,10],
      [3,17,2],
      [2,17,8],
      [8,17,16],
      [17,15,16],
      [16,15,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.231,0.148],[-4.864,-3.706]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.62,3.16,0.72],[4.02,5.98,0.65],[6.95,8.92,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.84,
    sill: false,
    ledge: 3.59,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-leliedwarsstraat-5-amsterdam",
  name: "Eerste Leliedwarsstraat 5 (Amsterdam)",
  description: "Eerste Leliedwarsstraat 5 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00741/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002550?volgnummer=2"],
});
