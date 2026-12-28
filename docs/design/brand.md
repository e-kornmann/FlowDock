# Brand

The look of FlowDock. The customer app is the [showcase](../about/flowdock.md#showcase), and the operations app uses the same brand basics ([roadmap](../project/roadmap.md#design-track)).

To see it all together, open [brand-preview.html](brand-preview.html) in a browser.

---

## Logo

The logo is the FWDK wordmark. The mark, a cropped combination of its letterforms, is the favicon and the large graphic on the business card and the truck.

| File | Use |
| --- | --- |
| [fwdk_pos.svg](fwdk_pos.svg) | Wordmark in Navy, for light backgrounds |
| [favicon_pos.svg](favicon_pos.svg) | Mark in Navy on a white tile |
| [favicon_neg.svg](favicon_neg.svg) | Mark in white, for Navy or Cobalt backgrounds |

The logo is Navy or white. Mockups of the logo, business card and truck are in this folder.

---

## Colours

The apps are light mode only. Mist fills most of the screen, Navy comes second and Cobalt marks what you can press. All three share almost the same violet-blue hue, so they read as one family. Many water rental brands use bright blue too. FlowDock stands apart through the violet tone, the light, airy surfaces and the large cropped mark, not through avoiding blue.

| Name | Hex | Role | Contrast on Mist | Contrast on white |
| --- | --- | --- | --- | --- |
| Mist | `#F7F7FD` | Dominant: the background of every screen | — | 1.1:1 |
| Navy | `#211F4D` | Second: logo, headings, body text, a few dark surfaces | 14.4:1 | 15.4:1 |
| Cobalt | `#5C5CF5` | Action: buttons, links, selected states | 4.6:1 | 4.9:1 |

White is for cards and input fields on Mist, and for text on Navy and Cobalt. Mist and white are close, so cards get a thin border in `#E1E1F2`.

### Colours per medium

| Medium | Navy | Cobalt |
| --- | --- | --- |
| Web and apps | `#211F4D` | `#5C5CF5` |
| Print, such as business cards | Pantone 2766 C | Pantone 2726 C |
| Vehicle wraps | Close to `#211F4D` | Close to `#6666FF` |

Screen colours don't have to match the Pantone swatches exactly. Pantone 2766 C is the nearest match for Navy. Pantone 275 C is about as close and more violet, so compare both on a physical swatch before the first print run.

`#5C5CF5` is `#6666FF` made just deep enough to be readable: white text on `#6666FF` reaches only 4.3:1, and `#6666FF` links on Mist 4.0:1. `#6666FF` is the target for choosing the wrap film, not a colour for links or buttons.

### Business cards

- **Paper:** silk or matte coated, 350 to 400 gsm. Uncoated paper absorbs more ink and makes Navy look dull.
- **Ink:** offset with two spot colours, not converted to CMYK, which would dull Cobalt.
- **Finish:** scuff-resistant matte lamination, because large dark areas show scratches and fingerprints.
- **Proof:** ask for a sample on the chosen paper, with the lamination, before the full run.

### Usage

Contrast follows WCAG 2.2 level AA: 4.5:1 for normal text, 3:1 for large text (at least 24px, or about 18.7px bold) and for the parts of a control you need to see.

- **The main action is a filled Cobalt button with white text**, usually one per screen. Other actions are outlined Cobalt buttons or links, so the main one still stands out.
- **Cobalt means you can press it.** Keep it out of plain text and decoration in the apps.
- **On Navy, buttons are white with Navy text, and links are white.** Cobalt on Navy reaches only 3.2:1, too little for text.
- **Don't make Mist darker or Cobalt lighter.** Cobalt text on Mist is just above the 4.5:1 minimum.

---

## Typography

The apps use **Chakra Petch**, an open-source font (SIL Open Font License). The "flowdock" lettering on the business card and the truck is set in it too, and its cut corners match the 45-degree cuts in the logo.

| Weight | Use |
| --- | --- |
| 400 | Body text |
| 500 | Labels |
| 600 | Buttons and subheadings |
| 700 | Headings |

The font files are in [fonts/chakra-petch](fonts/chakra-petch/), upright only, for Latin and extended Latin characters (names such as Łukasz and Şahin). The license file stays next to them.
