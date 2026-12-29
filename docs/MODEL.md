# Regular polygon diagram

## Scope

A fixed mathematical reference circle with radius R=100, center C=(160,160), and a regular convex n-gon. Independent state n∈{3,…,12}, opening ratio p∈{0,10,…,100}%, rotation d∈{0,15,…,345} degrees. These are diagram coordinates and no physical parameters. The radius r=R·p/100 is the circumradius, not a mechanical blade length, camera setting, aperture diameter or engineering tolerance.

## Geometry

For i=0,…,n−1, angular position θ_i=(d−90)·π/180 + 2πi/n. Vertex P_i=(160+r cos θ_i,160+r sin θ_i), in a y-down SVG coordinate system. The radius ring has r and first-vertex marker appears only for positive radius. The fixed reference graphic remains unchanged.

Each of n equal triangles has area r² sin(2π/n)/2. Total A=n·r² sin(2π/n)/2. Divide A by πR² for reference fraction f; equivalent circle radius q=√(A/π). With r=0 every vertex coincides, area and fraction zero, equivalent radius zero; the central closure mark is visible instead of a vertex marker. With r=R each polygon vertex lies on the reference circle but finite straight edges omit circular segments, so f<1. At fixed n radius ratio scales area quadratically. Rotation does not change area.

## Independent oracle

The fixture enumerates every bounded input across 10×11×24=2640 settings. It computes edge=2r sin(π/n), inradius=r cos(π/n), expected area n·edge·inradius/2, and an independent shoelace calculation from actual generated points. It verifies every vertex radius, adjacent edge length, reference bounds, every vertex orientation by alternative independent sine/cosine expression, equivalent area and fraction. No browser raster estimate substitutes for geometry.

## State and numeric presentation

The normalizer rounds and clamps finite values; invalid nonfinite values fall back to opening defaults. Archive presets are fixed own keys. A draft changes only native display labels until Apply. Apply stores changed complete states, retains at most 32 history entries, Undo restores the previous state, Reset returns to the chosen opening preset. All state is ephemeral. Units are illustrative and rounded to two decimals only in visible receipts. Actual SVG attributes preserve numeric computed coordinates. Neither the visible numeric rounding nor the rendered graphic is manufacturing, optical, engineering, navigation or camera exposure guidance.
