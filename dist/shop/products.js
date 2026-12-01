// Shop catalog: one object per product. type: template | asset | app | bundle. art: core | rack | app | bundle.
// Optional image (public URL) and imageAlt replace the placeholder art. Optional points: up to three short facts shown on the card.
const products = [
  {
    "name": "Set Architect",
    "type": "app",
    "label": "Independent app",
    "price": "$128",
    "availability": "First release planned — not yet available",
    "description": "Set Architect is a set-planning app for building Ableton Live sets from a session template and song stems, with routing review, stem matching and build preparation.",
    "points": [
      "Start from a template, an existing ALS or a saved working file",
      "Stem matching by filename, reviewed and approved by you",
      "Routing shown as a details list and a visual canvas"
    ],
    "art": "app",
    "image": "https://pub-d5ed5e2b96684f8ca98bd9817f6707dc.r2.dev/products/set-architect/sa-promo/sa-1x1-untitledconfigurationstemmapping.png",
    "imageAlt": "Set Architect auto stem mapping screen with stem channels selected",
    "format": "Independent app",
    "compat": "Supported operating-system and Ableton Live versions to be confirmed.",
    "included": "Start from a template, existing ALS or saved working file; review routing and matching; import song stems; check song metadata; choose build options; build and verify the resulting ALS.",
    "delivery": "When available, access instructions will be sent by email. Release timing and download details are to be confirmed.",
    "license": "License and activation terms will be shown before purchase. Final terms are to be confirmed."
  },
  {
    "name": "Core Tracks/Tune Template",
    "type": "template",
    "label": "Core template",
    "price": "$96",
    "availability": "Draft listing — not yet available",
    "description": "A modular Ableton Live starting point for playback, music cues, stage cues, click and tuning workflows.",
    "points": [
      "Added production, buses and physical outputs each clearly marked",
      "Band reference parts and a practice mix for each player",
      "Click, cue racks, tune clips, navigation and timecode reference in one session"
    ],
    "art": "core",
    "format": "Ableton Live template",
    "compat": "Intended for Ableton Live 11.3 onward and Live 12. Final version and system requirements to be confirmed.",
    "included": "Draft scope: a playback session template with music and vocal stem tracks, bus and output routing, band reference parts, navigation and tuning automation, plus Music Cue Rack, Stage Cue Rack, Click Rack and Tune Clip elements. Final contents to be confirmed.",
    "delivery": "After purchase, we’ll send an email with download or access instructions. Final timing and file details will be confirmed before launch.",
    "license": "License terms and permitted use will be shown before purchase. Final terms are to be confirmed."
  },
  {
    "name": "Stage Cue Rack",
    "type": "asset",
    "label": "Rack / asset",
    "price": "$16",
    "availability": "Draft listing — not yet available",
    "description": "A staging cue layer for crew communication, designed around selectable voices.",
    "points": [
      "112 crew cues, from STANDBY to PYRO",
      "Four voices to choose from",
      "Tone and high-shelf controls for in-ears"
    ],
    "art": "rack",
    "format": "Ableton rack",
    "compat": "Intended for Ableton Live 11.3 onward and Live 12. Final version and system requirements to be confirmed.",
    "included": "Draft scope: 112 stage cues in each of four voices, with voice and tone controls and the accompanying cue audio. Final contents to be confirmed.",
    "delivery": "After purchase, we’ll send an email with download or access instructions. Final timing and file details will be confirmed before launch.",
    "license": "License terms and permitted use will be shown before purchase. Final terms are to be confirmed."
  },
  {
    "name": "Music Cue Rack",
    "type": "asset",
    "label": "Rack / asset",
    "price": "$16",
    "availability": "Draft listing — not yet available",
    "description": "Music-direction cues organized for artist and band workflows.",
    "points": [
      "112 cues, from INTRO to VAMP",
      "Four voices to choose from",
      "Tone and high-shelf controls for in-ears"
    ],
    "art": "rack",
    "format": "Ableton rack",
    "compat": "Intended for Ableton Live 11.3 onward and Live 12. Final version and system requirements to be confirmed.",
    "included": "Draft scope: 112 music cues in each of four voices, with voice selection, tone controls and the accompanying voice audio. Final contents to be confirmed.",
    "delivery": "After purchase, we’ll send an email with download or access instructions. Final timing and file details will be confirmed before launch.",
    "license": "License terms and permitted use will be shown before purchase. Final terms are to be confirmed."
  },
  {
    "name": "Click Rack",
    "type": "asset",
    "label": "Rack / asset",
    "price": "$16",
    "availability": "Draft listing — not yet available",
    "description": "A reusable click and timing layer for live sessions.",
    "points": [
      "Selectable click sounds, supplied as WAV",
      "Tone frequency and high-shelf controls",
      "High and low accents, ±6 dB each"
    ],
    "art": "rack",
    "format": "Ableton rack",
    "compat": "Intended for Ableton Live 11.3 onward and Live 12. Final version and system requirements to be confirmed.",
    "included": "Draft scope: selectable click sounds (WAV), tone and high-shelf controls, and separate high and low accent adjustment. Final contents to be confirmed.",
    "delivery": "After purchase, we’ll send an email with download or access instructions. Final timing and file details will be confirmed before launch.",
    "license": "License terms and permitted use will be shown before purchase. Final terms are to be confirmed."
  },
  {
    "name": "Tune Clip Collection",
    "type": "asset",
    "label": "Rack / asset",
    "price": "$16",
    "availability": "Draft listing — not yet available",
    "description": "Prepared tuning-related clips for playback workflows; final product scope is to be confirmed.",
    "points": [
      "Clips for retune, key, scale, Flex-Tune, Humanize and target notes",
      "Sets for Auto-Tune Real-Time Advance and Real-Time X",
      "Clip names show the value Auto-Tune will display"
    ],
    "art": "rack",
    "format": "Clip collection",
    "compat": "Intended for Ableton Live 11.3 onward and Live 12. Requires Auto-Tune (not included) and a configured MIDI route. Final supported versions to be confirmed.",
    "included": "Draft scope: Ableton Live clips for automating Auto-Tune retune, key, scale, Flex-Tune, Humanize and target-note settings, with a settings reference image. Final contents to be confirmed.",
    "delivery": "After purchase, we’ll send an email with download or access instructions. Final timing and file details will be confirmed before launch.",
    "license": "License terms and permitted use will be shown before purchase. Final terms are to be confirmed."
  },
  {
    "name": "Bus Line Collection",
    "type": "asset",
    "label": "Rack / asset",
    "price": "$16",
    "availability": "Draft listing — not yet available",
    "description": "A proposed standalone collection of line-count and bus-cue assets.",
    "art": "rack",
    "format": "Digital asset collection",
    "compat": "To be confirmed.",
    "included": "Planned line-count and bus-identification cues. Final contents and file formats to be confirmed.",
    "delivery": "After purchase, we’ll send an email with download or access instructions. Final timing and file details will be confirmed before launch.",
    "license": "License terms and permitted use will be shown before purchase. Final terms are to be confirmed."
  },
  {
    "name": "Core Tracks/Tune Template + Set Architect",
    "type": "bundle",
    "label": "Bundle",
    "price": "$152",
    "availability": "Not yet available",
    "description": "The planned core template and Set Architect bundle.",
    "points": [
      "Core Tracks/Tune Template",
      "Set Architect",
      "Planned: Oaktone Line Check Lite and TAZ Lite"
    ],
    "art": "bundle",
    "format": "Template + app bundle",
    "compat": "Supported operating-system and Ableton Live versions to be confirmed.",
    "included": "Planned: Core Tracks/Tune Template, Set Architect, Oaktone Line Check Lite and Oaktone TAZ Lite. Final package to be confirmed.",
    "delivery": "When available, access instructions will be sent by email. Release timing and delivery details are to be confirmed.",
    "license": "Component and partner license terms will be shown before purchase. Final terms are to be confirmed."
  },
  {
    "name": "MIDI Clip Generator",
    "type": "app",
    "label": "Future concept",
    "price": "$16",
    "availability": "Concept only — not available",
    "description": "A potential clip-generation utility for Ableton workflows; its scope is still to be defined.",
    "art": "app",
    "format": "Future app concept",
    "compat": "To be confirmed.",
    "included": "No finished product or release is confirmed.",
    "delivery": "When available, access instructions will be sent by email. Release timing and delivery details are to be confirmed.",
    "license": "License and activation terms will be shown before purchase. Final terms are to be confirmed."
  },
  {
    "name": "Timecode Generator",
    "type": "app",
    "label": "Future concept",
    "price": "Free",
    "availability": "Concept only — not available",
    "description": "A potential standalone timecode tool; its features and release are not yet defined.",
    "art": "app",
    "format": "Future app concept",
    "compat": "To be confirmed.",
    "included": "No finished product, final pricing or release is confirmed.",
    "delivery": "When available, access instructions will be sent by email. Release timing and delivery details are to be confirmed.",
    "license": "License and activation terms will be shown before purchase. Final terms are to be confirmed."
  }
];
