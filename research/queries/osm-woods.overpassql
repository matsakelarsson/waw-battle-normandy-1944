[out:json][timeout:600];
// Woods and orchards. bbox S,W,N,E.
(
  way["landuse"="forest"](48.88,-1.96,49.84,0.40); relation["landuse"="forest"](48.88,-1.96,49.84,0.40);
  way["natural"="wood"](48.88,-1.96,49.84,0.40); relation["natural"="wood"](48.88,-1.96,49.84,0.40);
  way["landuse"="orchard"](48.88,-1.96,49.84,0.40);
);
out geom;
