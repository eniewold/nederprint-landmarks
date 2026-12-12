// Tussen de Bogen 36 in Amsterdam. RD-assen, lokale meters.
// AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177037",
  origin: [120938.21,488609.27],
  groundHeight: 44.307,
  groundSamplePoints: [[3.038,3.35],[0.419,5.785],[5.657,0.916],[3.753,4.119]],
  groundNapM: 1.317,
  source: "AHN",
  sourceUrl: "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCapabilities",
  attribution: "AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.",
  sourceNote: "Bebouwde ruimte onder het spoorviaduct. Actuele BAG-contour op het PDOK-maaiveld, bovenzijde op de lokale helling van het spoor uit AHN. Het spoor en de bovenleiding zijn buiten het pandmodel gehouden.",
  deck: "rail",
  heightCheck: {"samples":235,"delta":[0.02,0.03,0.05],"roofFraction":1.0,"measured":6.08,"model":6.08},
  courts: 0,
  parts: [
  {
    vertices: [
      [-7.354,2.493,4.7854],
      [3.135,-7.231,4.7268],
      [7.357,-2.508,4.7384],
      [7.357,-2.508,-0.55],
      [3.135,-7.231,-0.55],
      [-7.354,2.493,-0.55],
      [-3.119,7.231,4.797],
      [-3.119,7.231,-0.55],
    ],
    faces: [
      [0,1,2],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,5,6],
      [6,5,0],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [3,4,5],
      [3,5,7],
      [6,0,2],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.357,-2.508],[-3.119,7.231]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,4.07,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.71,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-36-amsterdam",
  name: "Tussen de Bogen 36",
  description: "De gevel aan de waterzijde is circa 14,3 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000222/equirectangular/panorama_4000.jpg"],
});
