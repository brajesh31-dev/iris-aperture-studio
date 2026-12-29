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

Serve site/ with ordinary static files and ES module MIME types. Node24 `npm test` exercises 2,640 bounded setting combinations, 19,800 actual vertices, independent shoelace and triangle-area oracle, side distances, reference bounds, zero and full opening and state restoration. The hosted browser journey verifies real rendered SVG coordinates, receipt values, geometry bounds, focus and keyboard changes, touch and pointer Apply, draft isolation, zero/Undo/Reset, archive presets, responsive overflow and local 404 over four widths and two motion settings. In-memory, hosted, and public-browser verification are recorded below.

No runtime dependencies, user accounts, external resources, audio, transactions or real client claims. No separate license or package/release grant is asserted.

## Verified deployment evidence (29 December 2026 UTC)

- [Live site](https://brajesh31-dev.github.io/iris-aperture-studio/) and [geometry bench](https://brajesh31-dev.github.io/iris-aperture-studio/bench.html).
- [Source checkpoint](https://github.com/brajesh31-dev/iris-aperture-studio/commit/29f76691e20cd0d0d7017aca50f940af175d8983): 35 tracked source files; [Pages verification and deployment](https://github.com/brajesh31-dev/iris-aperture-studio/actions/runs/52475814432) succeeded, including both model tests and the eight browser journeys. [CodeQL](https://github.com/brajesh31-dev/iris-aperture-studio/actions/runs/52475814417) succeeded: actual extractor receipt 4/4 JavaScript files and 2/2 Actions files.
- Independent public-browser verification: default 6/70/0 gave area 12730.57 and 40.52%; End on all three ranges left the applied result unchanged until Apply, which produced 12/100/345, area 30000.00, fraction 95.49%, equal-area radius 97.72, and first actual SVG point (134.1180954897, 63.4074173711). Home on radius then Apply collapsed all vertices to (160,160) with zero area and a closed marker. Undo restored the full opening; Reset restored the default. The archive Octave link set 8/80/15, area 18101.93 and fraction 57.62%, first actual point (180.7055236082, 82.7259338969). The observed desktop had no horizontal document overflow.
- GitHub showed zero open malware, Dependabot, code-scanning and secret-scanning alerts, with one main branch and no open pull requests or issues at inspection. These are snapshot observations, not a guarantee of future security.
- No npm submission, separate license grant, package, or release is asserted.
