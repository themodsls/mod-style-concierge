import { assetUrl } from '../lib/assets'
import { PHOREST_SERVICE } from './phorestLinks'

export const PARTLINE_TOPPER_SERVICE_ID = 'sl-toppers'

export const PARTLINE_TOPPER_EYEBROW = 'THE ART OF FULLER HAIR'
export const PARTLINE_TOPPER_TITLE = 'Introducing Hairlosophy YOU Partline Toppers'
export const PARTLINE_TOPPER_SUBTITLE =
  'Effortless volume. Beautiful coverage. A confidence boost that feels completely your own.'

export const PARTLINE_TOPPER_INTRO = [
  'Meet the Hairlosophy YOU Clip-In Partline Toppers — a luxurious, customizable solution designed to create the appearance of naturally fuller, more dimensional hair.',
  "Whether you're looking to soften the appearance of a widening part, add density where hair feels a little sparse, or simply enjoy a fuller look, these toppers offer a seamless way to elevate your everyday hair.",
] as const

export const PARTLINE_TOPPER_DETAILS_HEADING = 'THE DETAILS THAT MAKE THE DIFFERENCE'

export const PARTLINE_TOPPER_DETAILS = [
  {
    title: 'Natural-looking fullness',
    body: 'Adds beautiful density through the part and crown for a fuller, more dimensional look.',
  },
  {
    title: 'Seamless lace front',
    body: 'Creates a soft, natural-looking hairline that blends beautifully with your own hair.',
  },
  {
    title: 'Undetectable finish',
    body: 'The delicate lace construction helps minimize the appearance of a visible edge for a more realistic result.',
  },
  {
    title: 'Targeted coverage',
    body: 'Provides coverage where you need it most without the commitment of a full wig.',
  },
  {
    title: 'Effortless application',
    body: 'Secure clip-in design makes putting it on and taking it off simple.',
  },
  {
    title: 'Styling freedom',
    body: 'Human hair offers versatility for a customized cut, color blend, and styling experience.',
  },
  {
    title: 'No long-term commitment',
    body: 'No glue, tape, beads, or permanent installation.',
  },
  {
    title: 'Confidence in every style',
    body: 'From everyday wear to special occasions, enjoy the freedom of fuller-looking hair.',
  },
] as const

export const PARTLINE_TOPPER_CLOSING_TITLE = 'MORE HAIR. MORE POSSIBILITY. ALL YOU.'
export const PARTLINE_TOPPER_CLOSING_BODY =
  "Because beautiful hair isn't about changing who you are. It's about enhancing what you already have."
export const PARTLINE_TOPPER_AVAILABILITY = 'Available at The Style Lounge.'

export const PARTLINE_TOPPER_SPOTLIGHT_LABEL = 'NEW AT THE STYLE LOUNGE'

export const PARTLINE_TOPPER_BOOKING_URL = PHOREST_SERVICE.slExtensionConsult
export const PARTLINE_TOPPER_BOOKING_LABEL = 'Book Extension Consultation'

export const partlineTopperPhotos = [
  {
    id: 'ba-hair-partline-brunette',
    title: 'Hairlosophy YOU Partline Topper — Brunette',
    image: assetUrl('photos/ba-hair-partline-brunette.jpg'),
  },
  {
    id: 'ba-hair-partline-blonde',
    title: 'Hairlosophy YOU Partline Topper — Blonde',
    image: assetUrl('photos/ba-hair-partline-blonde.jpg'),
  },
] as const
