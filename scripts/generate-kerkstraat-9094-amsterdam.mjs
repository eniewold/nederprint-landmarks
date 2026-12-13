// Kerkstraat 90–94 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177404",
  origin: [120906.38,486403.81],
  groundHeight: 44.716,
  groundSamplePoints: [[7.668,7.073],[9.84,4.797],[5.496,9.348],[8.428,7.797]],
  groundNapM: 1.726,
  parts: [
  {
    vertices: [
      [2.347,10.678,-0.55],
      [11.035,1.574,-0.55],
      [-2.315,-10.674,-0.55],
      [-11.061,-1.664,-0.55],
      [11.035,1.574,13.749],
      [2.347,10.678,13.741],
      [-2.315,-10.674,13.759],
      [-11.061,-1.664,13.751],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [4,2,1],
      [2,4,6],
      [3,7,5],
      [5,0,3],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[11.035,1.589],[2.348,10.692]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,3.24,0.679],[4.43,6.64,0.65],[7.65,9.85,0.65],[10.86,13.06,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 13.7,
    sill: false,
    ledge: 3.76,
  },
  {
    line: [[-11.06,-1.65],[-2.315,-10.659]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.25,0.678],[4.44,6.64,0.65],[7.65,9.86,0.65],[10.87,13.07,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-9094-amsterdam",
  name: "Kerkstraat 90–94 (Amsterdam)",
  description: "Kerkstraat 90–94 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_0954_Track17_Sphere_00031/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
