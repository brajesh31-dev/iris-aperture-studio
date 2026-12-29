# Iris Aperture Studio

![Original Iris Field cover](site/art/cover.svg)

A fictional editorial exhibition of four original optical-inspired graphic studies and a real regular-polygon geometry bench. It is a two-dimensional mathematical illustration of the space between a circle and an inscribed polygon. It is not an actual camera lens, photography exposure model, physical optical instrument, mechanical blade plan or fabrication service.

## Catalogue

| Plate | Opening preset | Idea |
| --- | --- | --- |
| Trine | 3 sides, 90% radius, 30° | Three corners and broad circular gaps |
| Amber chamber | 6 sides, 70% radius, 0° | Reference overlay and quadratic area growth |
| Octave | 8 sides, 80% radius, 15° | Rotation and equal angular intervals |
| Twelvefold | 12 sides, 100% radius, 0° | Inscribed polygon approximates a circle |

Explore [Home](site/index.html), [Studies](site/archive.html), [Geometry bench](site/bench.html), [Method](site/method.html), and [Privacy and limits](site/privacy.html). The [model](docs/MODEL.md), [art direction](docs/DESIGN.md), [accessibility](docs/ACCESSIBILITY.md), and [testing](docs/TESTING.md) explain how the work was made and verified. [Security](SECURITY.md), [Contributing](CONTRIBUTING.md), and [Support](SUPPORT.md) govern the original project.

## Actual geometry

The fixed reference circle has radius 100 illustrative units and area π×100². A regular polygon is defined by equal sides 3 to 12, circumradius ratio 0 to 100% in 10% increments, and clockwise rotation 0 to 345° in 15° increments. All vertices are actual calculated SVG coordinates in a 320×320 view centered on (160,160). The opening is mathematically exact within this model. At zero radius all vertices coincide and a central closed mark is drawn. At 100% the straight edges still enclose less area than the reference circle.

```text
Native sides / radius / rotation draft
                  ↓ Apply
      normalize within bounded options
                  ↓
       regular polygon vertices and area
             ↙                  ↘
   SVG actual polygon         numeric receipts
   radius ring + marker       area / fraction / equivalent
```

Opening default: 6 sides, 70 units radius, 0°; exact first vertex (160,90), area 12730.57, fraction 40.52%, equal-area circle radius 63.66. Full 12-side radius and rotation 345°: 30000.00, 95.49%, 97.72, first vertex (~134.118095,63.407417). Zero produces 0.00 area and 0.00% fraction. Rotation changes coordinates, not area. Draft values are isolated until Apply. Undo restores the prior complete applied state and Reset restores the opening preset and clears history (maximum 32).

## Run and verify

Serve site/ with ordinary static files and ES module MIME types. Node24 `npm test` exercises 2,640 bounded setting combinations, 19,800 actual vertices, independent shoelace and triangle-area oracle, side distances, reference bounds, zero and full opening and state restoration. The hosted browser journey verifies real rendered SVG coordinates, receipt values, geometry bounds, focus and keyboard changes, touch and pointer Apply, draft isolation, zero/Undo/Reset, archive presets, responsive overflow and local 404 over four widths and two motion settings. In-memory verification is complete; hosted or direct live checks are reported only when observed.

No runtime dependencies, user accounts, external resources, audio, transactions or real client claims. No separate license or package/release grant is asserted.
