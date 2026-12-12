// Pand bij Uilenburgergracht (181900) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181900",
  origin: [122207.98,487060.2],
  groundHeight: 44.172,
  groundSamplePoints: [[6.067,-8.89],[7.474,-7.927],[4.659,-9.853],[6.659,-9.757]],
  groundNapM: 1.182,
  parts: [
  {
    vertices: [
      [8.121,-5.863,-0.55],
      [2.49,-9.714,-0.55],
      [-8.12,5.835,-0.55],
      [-2.491,9.687,-0.55],
      [8.121,-5.863,4.55],
      [-2.491,9.687,4.553],
      [-8.12,5.835,4.606],
      [2.49,-9.714,4.603],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,4],
      [4,0,3],
      [2,6,5],
      [5,3,2],
      [7,2,1],
      [2,7,6],
      [4,1,0],
      [1,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.489,-9.701],[8.12,-5.85]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.88,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: 4.52,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-uilenburgergracht-181900-amsterdam",
  name: "Pand bij Uilenburgergracht (181900)",
  description: "De gevel aan de waterzijde is circa 6,82 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001981/pano_0000_000584/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
