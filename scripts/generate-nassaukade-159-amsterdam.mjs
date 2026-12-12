// Nassaukade 159 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158889",
  origin: [120053.47,487154.08],
  groundHeight: 43.545,
  groundSamplePoints: [[10.027,2.639],[9.637,4.123],[10.417,1.154],[11.042,2.905]],
  groundNapM: 0.555,
  extra: "Voor ontbrekende dakdelen is de BAG-omtrek aangevuld met een prisma per uitbouw op de lokale mediane AHN-hoogte.",
  courts: 0,
  parts: [
  {
    vertices: [
      [-7.940999984741211,-5.25600004196167,-0.550000011920929],
      [-7.940999984741211,-5.25600004196167,3.0399999618530273],
      [-4.930865287780762,-4.466355800628662,-0.550000011920929],
      [-4.930865287780762,-4.466355800628662,3.0399999618530273],
      [-4.929999828338623,-4.468999862670898,14.543999671936035],
      [-9.50100040435791,0.6829999685287476,-0.550000011920929],
      [-9.50100040435791,0.6829999685287476,3.0399999618530273],
      [-6.843979835510254,1.3779394626617432,-0.550000011920929],
      [-6.843979835510254,1.3779394626617432,3.0399999618530273],
      [-6.843999862670898,1.378000020980835,14.536999702453613],
      [9.501999855041504,-0.6769999861717224,-0.550000011920929],
      [9.501999855041504,-0.6769999861717224,14.293999671936035],
      [7.941999912261963,5.261000156402588,-0.550000011920929],
      [7.941999912261963,5.261000156402588,14.279999732971191],
    ],
    faces: [
      [9,8,3],
      [2,11,3],
      [4,9,3],
      [11,4,3],
      [12,2,7],
      [7,8,12],
      [4,13,9],
      [8,9,13],
      [2,10,11],
      [2,12,10],
      [8,13,12],
      [10,12,13],
      [4,11,13],
      [10,13,11],
      [0,1,6],
      [1,3,6],
      [0,2,1],
      [1,2,3],
      [0,7,2],
      [0,6,5],
      [0,5,7],
      [6,3,8],
      [5,8,7],
      [5,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[9.501,-0.674],[7.941,5.265]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.66,0.72],[4.39,6.73,0.65],[7.89,10.23,0.65],[11.33,13.67,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.25,
    sill: false,
    ledge: 3.9,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-159-amsterdam",
  name: "Nassaukade 159",
  description: "De gevel aan de waterzijde is circa 6,14 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-58-37_00559/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
