// Pand 12178894 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012178894",
  origin: [121673.01,486905.33],
  groundHeight: 43.835,
  groundSamplePoints: [[-3.049,1.711],[-2.3,3.011],[-3.798,0.412],[-3.958,2.236]],
  groundNapM: 0.845,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-0.6809,-3.0625,2.3412],
      [1.922,2.3515,2.3646],
      [-0.4247,3.6445,2.4094],
      [-0.4247,3.6445,-0.55],
      [1.922,2.3515,-0.55],
      [-0.6809,-3.0625,-0.55],
      [-3.4229,-1.5506,2.3986],
      [-3.4229,-1.5506,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,5,6],
      [6,5,0],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12178894-amsterdam", "Pand 12178894 (Amsterdam)", "Pand 12178894 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"]);
