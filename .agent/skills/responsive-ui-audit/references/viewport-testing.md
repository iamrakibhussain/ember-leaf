# Viewport testing

Use representative widths around actual project breakpoints. The following ranges are coverage categories, not a prescription to add breakpoints:

| Category | Width |
| --- | --- |
| Small mobile | 320–374px |
| Standard mobile | 375–479px |
| Large mobile | 480–599px |
| Small tablet | 600–767px |
| Tablet | 768–1023px |
| Laptop | 1024–1279px |
| Desktop | 1280–1439px |
| Large desktop | 1440px+ |

Choose a width at each important transition and at least one width between transitions. Check portrait and landscape when orientation changes the composition, narrow browser windows, large screens, long labels, empty states, realistic data, and dynamic content.

For each viewport, record the route, width/height, orientation, browser or emulation method, observed issues, and whether interactions were exercised. Browser emulation is not physical-device testing.
