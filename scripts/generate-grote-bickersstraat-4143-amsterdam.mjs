// Grote Bickersstraat 41–43 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175942",
  origin: [121082.61,488670.63],
  groundHeight: 44.492,
  groundSamplePoints: [[5.599,-0.493],[5.517,-1.483],[5.682,0.497],[6.646,-0.58]],
  groundNapM: 1.502,
  parts: [
  {
    vertices: [
      [4.09,-2.359,-0.55],
      [-4.458,-1.541,-0.55],
      [-4.126,2.332,-0.55],
      [4.418,1.601,-0.55],
      [-4.458,-1.541,11.273],
      [4.09,-2.359,11.319],
      [4.418,1.601,11.422],
      [-4.126,2.332,11.374],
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
    line: [[4.089,-2.361],[4.419,1.599]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.64,0.72],[3.83,5.44,0.65],[6.45,8.05,0.65],[9.06,10.66,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.3,
    sill: false,
    ledge: 3.16,
  },
  {
    line: [[-4.127,2.329],[-4.458,-1.544]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.63,0.72],[3.82,5.41,0.65],[6.42,8.02,0.65],[9.03,10.62,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "grote-bickersstraat-4143-amsterdam",
  name: "Grote Bickersstraat 41–43 (Amsterdam)",
  description: "Grote Bickersstraat 41–43 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00141/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003764?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
