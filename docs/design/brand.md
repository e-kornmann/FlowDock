# Brand

The look of flowdock™. The customer app is the [showcase](../about/flowdock.md#showcase), and the operations app uses the same brand basics ([roadmap](../project/roadmap.md#design-track)).

To see it all together, open [brand-preview.html](brand-preview.html) in a browser.

---

## Name

The name is written **flowdock™**: always in lowercase, also at the start of a sentence or in a title, with the ™ at the top right of the word. The short form in the logo is FWDK. File names, code and web addresses use plain `flowdock`.

---

## Logo

The logo is the FWDK wordmark. The mark, a cropped combination of its letterforms, is the favicon and the large graphic on the business card and the truck.

| File | Use |
| --- | --- |
| [fwdk_pos.svg](fwdk_pos.svg) | Wordmark in Navy, for light backgrounds |
| [fwdk_neg.svg](fwdk_neg.svg) | Wordmark in Mist, for Navy or Cobalt backgrounds |
| [favicon_pos.svg](favicon_pos.svg) | Mark in Navy on a Mist tile |
| [favicon_neg.svg](favicon_neg.svg) | Mark in Mist on a Navy tile |

The logo is Navy on light backgrounds and Mist or white on dark ones. Mockups of the logo, business card and truck are in this folder.

---

## Colours

The apps are light mode only. Mist fills most of the screen, Navy comes second and Cobalt marks what you can press. All three share almost the same violet-blue hue, so they read as one family. Many water rental brands use bright blue too. flowdock™ stands apart through the violet tone, the light, airy surfaces and the large cropped mark, not through avoiding blue.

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

Screen colours don't have to match the Pantone swatches exactly. Pantone 2766 C is the nearest match for Navy. Pantone 275 C is about as close and more violet, so compare both on a physical swatch before the first print run.

`#5C5CF5` is `#6666FF` made just deep enough to be readable: white text on `#6666FF` reaches only 4.3:1, and `#6666FF` links on Mist 4.0:1.

### Business cards

- **Paper:** silk or matte coated, 350 to 400 gsm. Uncoated paper absorbs more ink and makes Navy look dull.
- **Ink:** offset with two spot colours, not converted to CMYK, which would dull Cobalt.
- **Finish:** scuff-resistant matte lamination, because large dark areas show scratches and fingerprints.
- **Proof:** ask for a sample on the chosen paper, with the lamination, before the full run.

### Usage

Contrast follows WCAG 2.2 level AA: 4.5:1 for normal text, 3:1 for large text (at least 24px, or about 18.7px bold) and for the parts of a control you need to see.

- **The main action is a filled Cobalt button with white text**, usually one per screen. Other actions are outlined Cobalt buttons or links, so the main one still stands out.
- **Cobalt means you can press it.** The one exception is a heading, which is too large to be mistaken for a link. Keep Cobalt out of other text and decoration in the apps.
- **On Navy, everything you can press is white:** the main action is a filled white button with Navy text, other actions are outlined white buttons, and links are white. Cobalt on Navy reaches only 3.2:1, too little for text.
- **Don't make Mist darker or Cobalt lighter.** Cobalt text on Mist is just above the 4.5:1 minimum.

---

## Typography

| Font | Use |
| --- | --- |
| **Chakra Petch** 400 | Large headings, from about 40px, in Cobalt or Navy |
| **Chakra Petch** 500 | Smaller headings, in Cobalt or Navy |
| **Onest** 400 | Everything else by default: body text, labels, prices, links |
| **Onest** 500 | Small titles such as card titles, buttons and the selected menu item |

- **Nothing is bolder than 500.** Show importance with size, space and colour first, not with weight.
- **Both fonts use their normal letter spacing.**
- **In a heading, the ™ is small, light and raised**, because the normal sign looks too thick next to the letters: `font-weight: 300; font-size: 0.45em; line-height: 0; vertical-align: 0.75em`. That is the only use of Chakra Petch 300. In body text the normal ™ is fine.

Chakra Petch links the headings to the brand: the "flowdock" lettering on the business card and the truck is set in it, and its cut corners match the 45-degree cuts in the logo. Onest is calmer and easier to read in small text, tables and prices.

Both fonts are open source (SIL Open Font License). The files are in [fonts](fonts/), upright only, for Latin and extended Latin characters (names such as Łukasz and Şahin). Each font keeps its license file next to it. Only add fonts with a license that allows sharing the files, because the repository is on GitHub.
