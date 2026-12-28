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

The logo is Navy or white, never Aperol. Mockups of the logo, business card and truck are in this folder.

---

## Colours

The palette follows the logo: a deep navy with a cobalt blue that leans toward violet. Many water rental brands use bright blue too. FlowDock stands apart through the violet tone, the dark navy and the large cropped mark, not through avoiding blue.

| Name | Hex | Role | Contrast on white |
| --- | --- | --- | --- |
| Navy | `#1B1936` | Primary dark: logo, headings, body text, dark surfaces | 17.0:1 |
| Cobalt | `#455CC7` | Primary: links, buttons, selected states, brand surfaces | 5.8:1 |
| Aperol | `#F25C2A` | Accent: the main action on a screen | 3.3:1 |
| Mist | `#EDF2F2` | Light background | — |

Aperol is named after the drink FlowDock sells as a consumable.

### Cobalt per medium

| Medium | Colour |
| --- | --- |
| Web and apps | `#455CC7` |
| Print, such as business cards | Pantone 2726 C |
| Vehicle wraps | Close to `#6666FF`, brighter and more violet on purpose |

`#6666FF` is a screen colour, so it is the target for choosing the wrap film. Don't use it for links or buttons: white on it reaches only 4.3:1.

### Usage

Contrast follows WCAG 2.2 level AA: 4.5:1 for normal text, 3:1 for large text (at least 24px, or about 18.7px bold) and for the parts of a control you need to see.

- **Aperol is only for the main action in the apps**, usually one per screen, so it keeps pointing at the main thing to do. The logo, print and vehicles use Navy, Cobalt and white.
- **Text on an Aperol fill is Navy** (5.1:1), not white (3.3:1).
- **Aperol is never small text on a light background.** Where orange has to be small text, use the darker `#C2410C` (5.2:1).
- **Aperol and Cobalt don't touch.** They reach only 1.8:1 against each other. Put an Aperol button on white, Mist or Navy.
- **Text on Navy or Cobalt is white or Mist.** Links on Navy are white too: Cobalt on Navy reaches only 2.9:1, so there it is for decorative shapes.
- **Cobalt works as text on white and on Mist** (5.2:1). Navy on Mist reaches 15.0:1.

---

## Typography

The apps use **Chakra Petch**, an open-source font (SIL Open Font License). Its cut corners match the 45-degree cuts in the logo.

| Weight | Use |
| --- | --- |
| 400 | Body text |
| 500 | Labels |
| 600 | Buttons and subheadings |
| 700 | Headings |

The font files are in [fonts/chakra-petch](fonts/chakra-petch/), upright only, for Latin and extended Latin characters (names such as Łukasz and Şahin). The license file stays next to them.
