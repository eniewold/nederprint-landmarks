// Nova Zemblastraat 77 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012139299",
  origin: [120707.71,489209.37],
  groundHeight: 43.656,
  groundSamplePoints: [[-1.149,-5.322],[-0.091,-5.551],[-2.207,-5.093],[-1.371,-6.348]],
  groundNapM: 0.666,
  parts: [
  {
    vertices: [
      [-1.241,4.471,-0.55],
      [2.985,3.554,-0.55],
      [1.253,-4.457,-0.55],
      [-2.98,-3.541,-0.55],
      [2.985,3.554,3.834],
      [-1.241,4.471,3.822],
      [1.253,-4.457,3.841],
      [-2.98,-3.541,3.828],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.98,-3.545],[1.252,-4.46]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.15,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.79,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nova-zemblastraat-77-amsterdam",
  name: "Nova Zemblastraat 77",
  description: "De gevel aan de waterzijde is circa 4,33 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/14/TMX7316010203-001951/pano_0000_000174/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
