// Zeeburgerstraat 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169759",
  origin: [123577.53,486653.04],
  groundHeight: 45.037,
  groundSamplePoints: [[0.595,6.318],[-1.89,6.551],[3.08,6.086],[0.693,7.364]],
  groundNapM: 2.047,
  parts: [
  {
    vertices: [
      [-4.505,5.438,-0.55],
      [5.436,4.508,-0.55],
      [4.498,-5.44,-0.55],
      [-5.443,-4.513,-0.55],
      [5.436,4.508,3.479],
      [-4.505,5.438,3.483],
      [4.498,-5.44,3.491],
      [-5.443,-4.513,3.495],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[5.439,4.509],[-4.501,5.439]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.8,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.44,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeeburgerstraat-1-amsterdam",
  name: "Zeeburgerstraat 1",
  description: "De gevel aan de waterzijde is circa 9,98 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000142/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
