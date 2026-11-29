// Questions and branching copied from the live Typeform contact form on 2026-11-28.
// One change: the résumé question also accepts a PDF upload.
export default {
 // Wording shown on the last step. The server records the sign-up wording with
 // each yes, so change its version whenever the words change.
 "privacy": "We use these details to reply to your inquiry.",
 "optIn": { "version": "2026-11-29", "text": "Email me SYNCRONICITY news, workshops and offers. I can unsubscribe at any time." },
 "mark": '<svg viewBox="0 0 92 80" aria-hidden="true"><path d="M0 0 46 27 0 54zM46 26l46 27-46 27z" fill="currentColor"/></svg>',
 "welcome": {
  "title": "From arena tours to one-offs, rig rentals to road packages, and everything in between, let us know how we can elevate your project.",
  "button": "Start"
 },
 "thanks": "We got your message. Thanks!",
 "fields": [
  {
   "ref": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf",
   "type": "multiple_choice",
   "title": "How can we help?",
   "required": true,
   "choices": [
    {
     "ref": "9eb30e7f-98a3-4614-a8be-24a29dd3595f",
     "label": "Engineer services"
    },
    {
     "ref": "350f2d01-9c99-47cc-ae0f-97c1faca1db0",
     "label": "Gear rentals and builds"
    },
    {
     "ref": "4e8ee231-7786-4fc8-877e-90080ba3f4fd",
     "label": "Studio booking"
    },
    {
     "ref": "40bae6d6-0389-41bc-a796-cce7dfc270dc",
     "label": "Consultation/training"
    },
    {
     "ref": "aa0d0e0c-d41b-41f1-ac80-7fc03702259e",
     "label": "Work for SYNCRONICITY"
    }
   ],
   "other": true
  },
  {
   "ref": "ac24aad5-882b-489b-a8e2-e7624abca99d",
   "type": "inline_group",
   "title": "Tell us about your engineer needs.",
   "fields": [
    {
     "ref": "788c134d-e5c5-4143-961a-3ebb177886b6",
     "type": "multiple_choice",
     "title": "What roles are needed?",
     "required": true,
     "choices": [
      {
       "ref": "515844f4-1dd9-4a00-9da2-657b414e5422",
       "label": "Playback engineer"
      },
      {
       "ref": "896fd25b-b25e-4aba-8c80-eab038101921",
       "label": "Musical director"
      },
      {
       "ref": "a689cfc0-6dad-40f7-8128-3877ab484169",
       "label": "Producer/Mixer"
      },
      {
       "ref": "cf21c200-b754-48d9-93ed-8fd499f07be3",
       "label": "FOH"
      },
      {
       "ref": "251931f8-c82b-4d34-9fc0-b18c283d6d04",
       "label": "Monitors"
      },
      {
       "ref": "67d98681-3d6b-4b71-a208-c6189975ab8c",
       "label": "Backline tech"
      }
     ],
     "multiple": true
    },
    {
     "ref": "84fe359d-9b2d-429a-9a71-b102b7f1e43c",
     "type": "dropdown",
     "title": "Select the desired option regarding multiple engineers.",
     "required": true,
     "choices": [
      {
       "ref": "8e6c49fe-e493-4dae-a7e7-dc9795f6c618",
       "label": "I need multiple engineers"
      },
      {
       "ref": "58f194f6-730c-478b-82ad-64d0acdd8c40",
       "label": "I do not need multiple engineers"
      }
     ]
    }
   ]
  },
  {
   "ref": "631b2803-75fe-4756-913e-843a263fd914",
   "type": "multiple_choice",
   "title": "What are your gear needs?",
   "required": true,
   "choices": [
    {
     "ref": "f621a412-b0aa-4df7-bc9c-611551390640",
     "label": "Rig rental services"
    },
    {
     "ref": "64b09bcd-fe8a-43b0-80e0-23e684450b8c",
     "label": "System design and build services"
    },
    {
     "ref": "b6b66ffb-b119-41f4-aab2-a4601a43bd81",
     "label": "None, engineering services only"
    }
   ]
  },
  {
   "ref": "781656f6-f4ad-4997-8b38-05747029fe22",
   "type": "inline_group",
   "title": "Tell us more about the engineer dates range(s).",
   "fields": [
    {
     "ref": "a990743a-02cf-4a2d-8180-4a88dacce508",
     "type": "short_text",
     "title": "What day do you need the engineer to begin working?",
     "required": true
    },
    {
     "ref": "50a139cd-a4bb-428a-a952-33b7c80ed4ba",
     "type": "short_text",
     "title": "What is the last day you need the engineer to be working?",
     "required": true
    }
   ]
  },
  {
   "ref": "56f109c3-14ef-4682-bf17-c766fd3c1fe3",
   "type": "short_text",
   "title": "What is the first date the rig is needed?",
   "required": true
  },
  {
   "ref": "14b0271a-62bf-4a26-b8f3-622d75c192ac",
   "type": "short_text",
   "title": "What is the last date the rig is needed?",
   "required": true
  },
  {
   "ref": "2604c804-cffa-4015-8221-0089e7ce70ab",
   "type": "multiple_choice",
   "title": "What type of system do you need?",
   "required": true,
   "choices": [
    {
     "ref": "3850a1ef-5c36-4dde-a22d-f1f70712035a",
     "label": "Playback"
    },
    {
     "ref": "746207da-8c7a-4e5b-bc19-bb5bc77ce09b",
     "label": "Autotune/VFX"
    },
    {
     "ref": "50999cca-5b45-4b11-ab18-fd07d60c9608",
     "label": "Recording"
    },
    {
     "ref": "764c4596-69bc-4022-8a87-456406a6cac9",
     "label": "MIDI Instruments"
    },
    {
     "ref": "e8d0afea-2132-4984-9692-cc9322944d67",
     "label": "Wireless IEMs"
    },
    {
     "ref": "adf041c9-12ad-45f7-ba1d-45729a3d043a",
     "label": "Wireless Mics"
    },
    {
     "ref": "8e3f6d54-9f15-4051-af65-8e9fa7d4f00e",
     "label": "Fly console package"
    },
    {
     "ref": "8fa6987f-fae0-4290-a690-7638208a7aa5",
     "label": "Computer(s) (playback/recording)"
    },
    {
     "ref": "2f1ac1f2-8237-4407-8e1f-1f86ed62163e",
     "label": "Teleprompters"
    }
   ],
   "multiple": true
  },
  {
   "ref": "166b4b6a-deef-4d2b-9cba-672ac6a4d699",
   "type": "multiple_choice",
   "title": "Select which best describes your needs",
   "required": true,
   "choices": [
    {
     "ref": "28a2ef50-3b14-4026-b74c-9e30d96f23ab",
     "label": "I need a budget friendly, modest channel count, analog rig"
    },
    {
     "ref": "7ffec5a8-a018-4bbf-908f-edad129d92d0",
     "label": "I need a robust, high channel count, analog/digital rig"
    }
   ]
  },
  {
   "ref": "3c388571-a2fb-4bd7-80cd-42120917d482",
   "type": "long_text",
   "title": "What instrument(s) are going to be played?",
   "required": true,
   "description": "Please also share any details regarding connectivity and/or backline."
  },
  {
   "ref": "448dbda9-3f3e-4100-bde3-da2057e43100",
   "type": "long_text",
   "title": "Please share any details about your existing audio package, show concept, I/O, and operator/engineer.",
   "required": true
  },
  {
   "ref": "742fb674-54bb-467a-bab3-ac3322d06ffc",
   "type": "short_text",
   "title": "Do you need to rent or buy the computer(s)?",
   "required": true
  },
  {
   "ref": "9497b917-9253-4257-b88b-dc4866e5728b",
   "type": "multiple_choice",
   "title": "Do you have your own engineer to operate this system?",
   "required": true,
   "choices": [
    {
     "ref": "1063a990-8325-488d-b28e-3e48b0be3e19",
     "label": "Yes"
    },
    {
     "ref": "aaa0747d-a23c-4552-ab52-6ffd9a4a2814",
     "label": "No"
    }
   ]
  },
  {
   "ref": "e55df8f6-8be1-4805-b2d3-2e78c95aa425",
   "type": "inline_group",
   "title": "Tell us more about the engineer date range(s).",
   "fields": [
    {
     "ref": "8d2acf9a-1427-426c-a47c-54432b01a775",
     "type": "short_text",
     "title": "What day do you need the engineer to begin working?",
     "required": true
    },
    {
     "ref": "4692d611-f954-4ab5-af98-8c0a76511cc2",
     "type": "short_text",
     "title": "What is the last day you need the engineer to be working?",
     "required": true
    }
   ]
  },
  {
   "ref": "1b06c17f-6a58-4e6a-a472-7b50120dd369",
   "type": "statement",
   "title": "Thank you! We're almost wrapped up.",
   "button": "Continue"
  },
  {
   "ref": "9b28bfe4-5070-49f7-8fd9-fd6dc0dca973",
   "type": "multiple_choice",
   "title": "Are you interested in consultation or training?",
   "required": true,
   "choices": [
    {
     "ref": "f75365e5-183e-4053-a370-bf5dd789b196",
     "label": "Consultation"
    },
    {
     "ref": "7527415b-2fd8-4551-afd6-c683c20d4f95",
     "label": "Training"
    }
   ]
  },
  {
   "ref": "bcc5c458-ee9b-4ca0-b735-a57ef1347a2f",
   "type": "statement",
   "title": "*From guiding high-level productions to advising independent artists, we offer creative and technical consultation on all things music and audio.* \n\nPlease proceed to let us know how we can help!",
   "button": "Continue"
  },
  {
   "ref": "3698846e-a935-429e-82ae-328385f675e9",
   "type": "statement",
   "title": "*We are always accepting resumés for experienced playback engineers, mix engineers, backline technicians, and similar roles.*\n\nPlease note that we generally don't work with individuals who are just starting, nor those without a referral or recommendation.\n\nIf you consider yourself qualified, please continue! If you'd like to instead explore training with us, please navigate backward and select \"Consultation/training\".",
   "button": "Continue"
  },
  {
   "ref": "e2229088-1873-474e-a321-52d1079e6cbf",
   "type": "inline_group",
   "title": "Tell us more about your desired studio date(s)",
   "description": "Dates are subject to the studio's availability.",
   "fields": [
    {
     "ref": "8eaf2c97-b5bc-4cd9-95bc-1cb9cd21e3cd",
     "type": "short_text",
     "title": "What day do you need to book the studio?",
     "required": true
    },
    {
     "ref": "1cf5955a-f577-40f4-85b1-458c22f16293",
     "type": "short_text",
     "title": "If you are looking to book more than one day, what is the end date?"
    }
   ]
  },
  {
   "ref": "baf4b2e8-c8cb-40aa-9d32-c410ddb00099",
   "type": "long_text",
   "title": "What gear needs do you have? Let us know if there's anything you want to use in particular or if there's anything you'd like us to source.",
   "description": "Feel free to review our *[gear list](https://brickhousehollywood.carrd.co/)*."
  },
  {
   "ref": "bd022423-a39f-44ec-8ad2-7ce7574608de",
   "type": "multiple_choice",
   "title": "Is there a playback session built?",
   "required": true,
   "choices": [
    {
     "ref": "f8662022-bae9-465e-809e-c845248cfba8",
     "label": "Yes, and it's built inside of Ableton Live"
    },
    {
     "ref": "3fd02d06-62e3-4a44-9431-b59be5f5a5fd",
     "label": "No, we need one built from scratch"
    },
    {
     "ref": "1206415c-81ae-43e5-b63a-48272d6532c6",
     "label": "No, we need one converted from a different DAW (other than Ableton Live)"
    }
   ]
  },
  {
   "ref": "42ed1340-ad07-40e6-9bab-17593c18a303",
   "type": "long_text",
   "title": "Please give us a general overview of the gear and stage responsibilities",
   "required": true
  },
  {
   "ref": "ad1fc81a-ff54-48dd-a536-0d6754f1ef95",
   "type": "long_text",
   "title": "Please share any details about the audio package including the consoles, show files, monitoring, staging, patch and I/O lists, etc.",
   "required": true
  },
  {
   "ref": "fc30d659-b766-4d94-aefb-ddc69a6ea207",
   "type": "long_text",
   "title": "*SYNCRONICITY specializes in offering Musical Direction services such as show programming, band/team leadership, rehearsing, audio/mix oversight for live, studio, broadcast, and beyond.*\n\nWe're excited to work together! Please tell us more about your project.",
   "required": true
  },
  {
   "ref": "a85ac9e1-14d3-48f3-ba42-641db404cd42",
   "type": "long_text",
   "title": "*At SYNCRONICITY, we are comprised of and connected to many talented music producers, engineers, mixers, sound designers, and beyond. *\n\nWe'd love to help make your project amazing. Tell us more about it.",
   "required": true
  },
  {
   "ref": "4399e884-f02b-4348-a5b5-ddac6e7cb7f3",
   "type": "long_text",
   "title": "Please tell us more."
  },
  {
   "ref": "9a9bc554-3714-4542-a81a-189d3f78b620",
   "type": "long_text",
   "title": "What kind of consultation are you looking for?",
   "required": true,
   "description": "Please let us know all possible details and information to help us understand how we can help you."
  },
  {
   "ref": "bb2d0ae1-0437-47f8-bd53-61b1f40d3ca9",
   "type": "long_text",
   "title": "Whether you are an experienced pro, or need more training, let us know what areas are relevant and what services you'd like to offer. ",
   "required": true,
   "description": "Examples include playback engineering, musical direction, rig building/design, tour etiquette, etc."
  },
  {
   "ref": "150d3ea6-0bc5-4044-9c64-a014a8599b13",
   "type": "website",
   "title": "Please share your latest résumé",
   "required": true,
   "description": "Attach a PDF (10 MB or less) or paste a link.",
   "upload": true
  },
  {
   "ref": "2fb97af4-3779-4cc1-b244-7b90b96d40c6",
   "type": "long_text",
   "title": "Is this information 100% confirmed on your end or are you waiting on any details? And are there any other details we should  know?",
   "required": true,
   "description": "If waiting for confirmation, please clarify."
  },
  {
   "ref": "0b4e8011-2415-4530-b308-337d4ddcf7cb",
   "type": "contact_info",
   "title": "Please enter your contact information so we can get back to you.",
   "description": "Instead of a company, you can put the artist you're representing. Or if not applicable or non-disclosed, please share some general information about who you are.",
   "fields": [
    {
     "ref": "ce0aa096-7f13-4183-a1ce-655994ca44fc",
     "type": "short_text",
     "title": "First name",
     "required": true
    },
    {
     "ref": "ddca12f8-4528-46a4-a44a-c02c82b16c17",
     "type": "short_text",
     "title": "Last name",
     "required": true
    },
    {
     "ref": "d31852ec-7fa3-40ae-adee-61f1b7cf4507",
     "type": "phone_number",
     "title": "Phone number"
    },
    {
     "ref": "07bea9ef-8abe-4999-9348-468ed0269d09",
     "type": "email",
     "title": "Email",
     "required": true
    },
    {
     "ref": "e1bb5fc0-7868-4624-a679-5ae5bfc37c51",
     "type": "short_text",
     "title": "Company",
     "required": true
    }
   ]
  },
  {
   "ref": "9768fc72-d51a-4649-9b62-2c3ebede2743",
   "type": "multiple_choice",
   "title": "How did you find us?",
   "required": true,
   "description": "If from a referral, please select \"Other\" and write their name.",
   "choices": [
    {
     "ref": "a17c427b-7ad9-4e53-a073-6a90ad32cfca",
     "label": "Google"
    },
    {
     "ref": "ee47495a-3dbb-4c66-8e52-05849778e4e2",
     "label": "Instagram"
    }
   ],
   "other": true
  }
 ],
 "logic": {
  "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf": [
   {
    "to": "ac24aad5-882b-489b-a8e2-e7624abca99d",
    "toType": "field",
    "if": {
     "op": "is",
     "vars": [
      {
       "type": "field",
       "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
      },
      {
       "type": "choice",
       "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
      }
     ]
    }
   },
   {
    "to": "631b2803-75fe-4756-913e-843a263fd914",
    "toType": "field",
    "if": {
     "op": "is",
     "vars": [
      {
       "type": "field",
       "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
      },
      {
       "type": "choice",
       "value": "350f2d01-9c99-47cc-ae0f-97c1faca1db0"
      }
     ]
    }
   },
   {
    "to": "e2229088-1873-474e-a321-52d1079e6cbf",
    "toType": "field",
    "if": {
     "op": "is",
     "vars": [
      {
       "type": "field",
       "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
      },
      {
       "type": "choice",
       "value": "4e8ee231-7786-4fc8-877e-90080ba3f4fd"
      }
     ]
    }
   },
   {
    "to": "9b28bfe4-5070-49f7-8fd9-fd6dc0dca973",
    "toType": "field",
    "if": {
     "op": "is",
     "vars": [
      {
       "type": "field",
       "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
      },
      {
       "type": "choice",
       "value": "40bae6d6-0389-41bc-a796-cce7dfc270dc"
      }
     ]
    }
   },
   {
    "to": "3698846e-a935-429e-82ae-328385f675e9",
    "toType": "field",
    "if": {
     "op": "is",
     "vars": [
      {
       "type": "field",
       "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
      },
      {
       "type": "choice",
       "value": "aa0d0e0c-d41b-41f1-ac80-7fc03702259e"
      }
     ]
    }
   },
   {
    "to": "4399e884-f02b-4348-a5b5-ddac6e7cb7f3",
    "toType": "field",
    "if": {
     "op": "always",
     "vars": []
    }
   }
  ],
  "631b2803-75fe-4756-913e-843a263fd914": [
   {
    "to": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf",
    "toType": "field",
    "if": {
     "op": "and",
     "vars": [
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
        },
        {
         "type": "choice",
         "value": "350f2d01-9c99-47cc-ae0f-97c1faca1db0"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "631b2803-75fe-4756-913e-843a263fd914"
        },
        {
         "type": "choice",
         "value": "b6b66ffb-b119-41f4-aab2-a4601a43bd81"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "781656f6-f4ad-4997-8b38-05747029fe22",
    "toType": "field",
    "if": {
     "op": "and",
     "vars": [
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
        },
        {
         "type": "choice",
         "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "631b2803-75fe-4756-913e-843a263fd914"
        },
        {
         "type": "choice",
         "value": "b6b66ffb-b119-41f4-aab2-a4601a43bd81"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "56f109c3-14ef-4682-bf17-c766fd3c1fe3",
    "toType": "field",
    "if": {
     "op": "is",
     "vars": [
      {
       "type": "field",
       "value": "631b2803-75fe-4756-913e-843a263fd914"
      },
      {
       "type": "choice",
       "value": "f621a412-b0aa-4df7-bc9c-611551390640"
      }
     ]
    }
   },
   {
    "to": "56f109c3-14ef-4682-bf17-c766fd3c1fe3",
    "toType": "field",
    "if": {
     "op": "is",
     "vars": [
      {
       "type": "field",
       "value": "631b2803-75fe-4756-913e-843a263fd914"
      },
      {
       "type": "choice",
       "value": "64b09bcd-fe8a-43b0-80e0-23e684450b8c"
      }
     ]
    }
   }
  ],
  "56f109c3-14ef-4682-bf17-c766fd3c1fe3": [
   {
    "to": "14b0271a-62bf-4a26-b8f3-622d75c192ac",
    "toType": "field",
    "if": {
     "op": "is",
     "vars": [
      {
       "type": "field",
       "value": "631b2803-75fe-4756-913e-843a263fd914"
      },
      {
       "type": "choice",
       "value": "f621a412-b0aa-4df7-bc9c-611551390640"
      }
     ]
    }
   },
   {
    "to": "2604c804-cffa-4015-8221-0089e7ce70ab",
    "toType": "field",
    "if": {
     "op": "is",
     "vars": [
      {
       "type": "field",
       "value": "631b2803-75fe-4756-913e-843a263fd914"
      },
      {
       "type": "choice",
       "value": "64b09bcd-fe8a-43b0-80e0-23e684450b8c"
      }
     ]
    }
   }
  ],
  "2604c804-cffa-4015-8221-0089e7ce70ab": [
   {
    "to": "166b4b6a-deef-4d2b-9cba-672ac6a4d699",
    "toType": "field",
    "if": {
     "op": "or",
     "vars": [
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "3850a1ef-5c36-4dde-a22d-f1f70712035a"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "746207da-8c7a-4e5b-bc19-bb5bc77ce09b"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "50999cca-5b45-4b11-ab18-fd07d60c9608"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "3c388571-a2fb-4bd7-80cd-42120917d482",
    "toType": "field",
    "if": {
     "op": "is",
     "vars": [
      {
       "type": "field",
       "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
      },
      {
       "type": "choice",
       "value": "764c4596-69bc-4022-8a87-456406a6cac9"
      }
     ]
    }
   },
   {
    "to": "448dbda9-3f3e-4100-bde3-da2057e43100",
    "toType": "field",
    "if": {
     "op": "or",
     "vars": [
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "e8d0afea-2132-4984-9692-cc9322944d67"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "adf041c9-12ad-45f7-ba1d-45729a3d043a"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "8e3f6d54-9f15-4051-af65-8e9fa7d4f00e"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "742fb674-54bb-467a-bab3-ac3322d06ffc",
    "toType": "field",
    "if": {
     "op": "is",
     "vars": [
      {
       "type": "field",
       "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
      },
      {
       "type": "choice",
       "value": "8fa6987f-fae0-4290-a690-7638208a7aa5"
      }
     ]
    }
   },
   {
    "to": "e55df8f6-8be1-4805-b2d3-2e78c95aa425",
    "toType": "field",
    "if": {
     "op": "and",
     "vars": [
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "2f1ac1f2-8237-4407-8e1f-1f86ed62163e"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
        },
        {
         "type": "choice",
         "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "9497b917-9253-4257-b88b-dc4866e5728b",
    "toType": "field",
    "if": {
     "op": "and",
     "vars": [
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "2f1ac1f2-8237-4407-8e1f-1f86ed62163e"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
        },
        {
         "type": "choice",
         "value": "350f2d01-9c99-47cc-ae0f-97c1faca1db0"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "2fb97af4-3779-4cc1-b244-7b90b96d40c6",
    "toType": "field",
    "if": {
     "op": "always",
     "vars": []
    }
   }
  ],
  "166b4b6a-deef-4d2b-9cba-672ac6a4d699": [
   {
    "to": "3c388571-a2fb-4bd7-80cd-42120917d482",
    "toType": "field",
    "if": {
     "op": "is",
     "vars": [
      {
       "type": "field",
       "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
      },
      {
       "type": "choice",
       "value": "764c4596-69bc-4022-8a87-456406a6cac9"
      }
     ]
    }
   },
   {
    "to": "448dbda9-3f3e-4100-bde3-da2057e43100",
    "toType": "field",
    "if": {
     "op": "or",
     "vars": [
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "e8d0afea-2132-4984-9692-cc9322944d67"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "adf041c9-12ad-45f7-ba1d-45729a3d043a"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "8e3f6d54-9f15-4051-af65-8e9fa7d4f00e"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "742fb674-54bb-467a-bab3-ac3322d06ffc",
    "toType": "field",
    "if": {
     "op": "is",
     "vars": [
      {
       "type": "field",
       "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
      },
      {
       "type": "choice",
       "value": "8fa6987f-fae0-4290-a690-7638208a7aa5"
      }
     ]
    }
   },
   {
    "to": "e55df8f6-8be1-4805-b2d3-2e78c95aa425",
    "toType": "field",
    "if": {
     "op": "and",
     "vars": [
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "2f1ac1f2-8237-4407-8e1f-1f86ed62163e"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
        },
        {
         "type": "choice",
         "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "9497b917-9253-4257-b88b-dc4866e5728b",
    "toType": "field",
    "if": {
     "op": "and",
     "vars": [
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "2f1ac1f2-8237-4407-8e1f-1f86ed62163e"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
        },
        {
         "type": "choice",
         "value": "350f2d01-9c99-47cc-ae0f-97c1faca1db0"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "e55df8f6-8be1-4805-b2d3-2e78c95aa425",
    "toType": "field",
    "if": {
     "op": "is",
     "vars": [
      {
       "type": "field",
       "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
      },
      {
       "type": "choice",
       "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
      }
     ]
    }
   },
   {
    "to": "9497b917-9253-4257-b88b-dc4866e5728b",
    "toType": "field",
    "if": {
     "op": "is",
     "vars": [
      {
       "type": "field",
       "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
      },
      {
       "type": "choice",
       "value": "350f2d01-9c99-47cc-ae0f-97c1faca1db0"
      }
     ]
    }
   },
   {
    "to": "2fb97af4-3779-4cc1-b244-7b90b96d40c6",
    "toType": "field",
    "if": {
     "op": "always",
     "vars": []
    }
   }
  ],
  "3c388571-a2fb-4bd7-80cd-42120917d482": [
   {
    "to": "448dbda9-3f3e-4100-bde3-da2057e43100",
    "toType": "field",
    "if": {
     "op": "or",
     "vars": [
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "e8d0afea-2132-4984-9692-cc9322944d67"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "adf041c9-12ad-45f7-ba1d-45729a3d043a"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "8e3f6d54-9f15-4051-af65-8e9fa7d4f00e"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "742fb674-54bb-467a-bab3-ac3322d06ffc",
    "toType": "field",
    "if": {
     "op": "is",
     "vars": [
      {
       "type": "field",
       "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
      },
      {
       "type": "choice",
       "value": "8fa6987f-fae0-4290-a690-7638208a7aa5"
      }
     ]
    }
   },
   {
    "to": "e55df8f6-8be1-4805-b2d3-2e78c95aa425",
    "toType": "field",
    "if": {
     "op": "and",
     "vars": [
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "2f1ac1f2-8237-4407-8e1f-1f86ed62163e"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
        },
        {
         "type": "choice",
         "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "9497b917-9253-4257-b88b-dc4866e5728b",
    "toType": "field",
    "if": {
     "op": "and",
     "vars": [
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "2f1ac1f2-8237-4407-8e1f-1f86ed62163e"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
        },
        {
         "type": "choice",
         "value": "350f2d01-9c99-47cc-ae0f-97c1faca1db0"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "e55df8f6-8be1-4805-b2d3-2e78c95aa425",
    "toType": "field",
    "if": {
     "op": "is",
     "vars": [
      {
       "type": "field",
       "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
      },
      {
       "type": "choice",
       "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
      }
     ]
    }
   },
   {
    "to": "9497b917-9253-4257-b88b-dc4866e5728b",
    "toType": "field",
    "if": {
     "op": "is",
     "vars": [
      {
       "type": "field",
       "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
      },
      {
       "type": "choice",
       "value": "350f2d01-9c99-47cc-ae0f-97c1faca1db0"
      }
     ]
    }
   },
   {
    "to": "2fb97af4-3779-4cc1-b244-7b90b96d40c6",
    "toType": "field",
    "if": {
     "op": "always",
     "vars": []
    }
   }
  ],
  "448dbda9-3f3e-4100-bde3-da2057e43100": [
   {
    "to": "742fb674-54bb-467a-bab3-ac3322d06ffc",
    "toType": "field",
    "if": {
     "op": "is",
     "vars": [
      {
       "type": "field",
       "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
      },
      {
       "type": "choice",
       "value": "8fa6987f-fae0-4290-a690-7638208a7aa5"
      }
     ]
    }
   },
   {
    "to": "e55df8f6-8be1-4805-b2d3-2e78c95aa425",
    "toType": "field",
    "if": {
     "op": "and",
     "vars": [
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "2f1ac1f2-8237-4407-8e1f-1f86ed62163e"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
        },
        {
         "type": "choice",
         "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "9497b917-9253-4257-b88b-dc4866e5728b",
    "toType": "field",
    "if": {
     "op": "and",
     "vars": [
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "2f1ac1f2-8237-4407-8e1f-1f86ed62163e"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
        },
        {
         "type": "choice",
         "value": "350f2d01-9c99-47cc-ae0f-97c1faca1db0"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "e55df8f6-8be1-4805-b2d3-2e78c95aa425",
    "toType": "field",
    "if": {
     "op": "is",
     "vars": [
      {
       "type": "field",
       "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
      },
      {
       "type": "choice",
       "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
      }
     ]
    }
   },
   {
    "to": "9497b917-9253-4257-b88b-dc4866e5728b",
    "toType": "field",
    "if": {
     "op": "is",
     "vars": [
      {
       "type": "field",
       "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
      },
      {
       "type": "choice",
       "value": "350f2d01-9c99-47cc-ae0f-97c1faca1db0"
      }
     ]
    }
   },
   {
    "to": "2fb97af4-3779-4cc1-b244-7b90b96d40c6",
    "toType": "field",
    "if": {
     "op": "always",
     "vars": []
    }
   }
  ],
  "742fb674-54bb-467a-bab3-ac3322d06ffc": [
   {
    "to": "e55df8f6-8be1-4805-b2d3-2e78c95aa425",
    "toType": "field",
    "if": {
     "op": "and",
     "vars": [
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "2f1ac1f2-8237-4407-8e1f-1f86ed62163e"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
        },
        {
         "type": "choice",
         "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "9497b917-9253-4257-b88b-dc4866e5728b",
    "toType": "field",
    "if": {
     "op": "and",
     "vars": [
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "2f1ac1f2-8237-4407-8e1f-1f86ed62163e"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
        },
        {
         "type": "choice",
         "value": "350f2d01-9c99-47cc-ae0f-97c1faca1db0"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "e55df8f6-8be1-4805-b2d3-2e78c95aa425",
    "toType": "field",
    "if": {
     "op": "is",
     "vars": [
      {
       "type": "field",
       "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
      },
      {
       "type": "choice",
       "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
      }
     ]
    }
   },
   {
    "to": "9497b917-9253-4257-b88b-dc4866e5728b",
    "toType": "field",
    "if": {
     "op": "is",
     "vars": [
      {
       "type": "field",
       "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
      },
      {
       "type": "choice",
       "value": "350f2d01-9c99-47cc-ae0f-97c1faca1db0"
      }
     ]
    }
   },
   {
    "to": "2fb97af4-3779-4cc1-b244-7b90b96d40c6",
    "toType": "field",
    "if": {
     "op": "always",
     "vars": []
    }
   }
  ],
  "9497b917-9253-4257-b88b-dc4866e5728b": [
   {
    "to": "1b06c17f-6a58-4e6a-a472-7b50120dd369",
    "toType": "field",
    "if": {
     "op": "is",
     "vars": [
      {
       "type": "field",
       "value": "9497b917-9253-4257-b88b-dc4866e5728b"
      },
      {
       "type": "choice",
       "value": "1063a990-8325-488d-b28e-3e48b0be3e19"
      }
     ]
    }
   },
   {
    "to": "e55df8f6-8be1-4805-b2d3-2e78c95aa425",
    "toType": "field",
    "if": {
     "op": "is",
     "vars": [
      {
       "type": "field",
       "value": "9497b917-9253-4257-b88b-dc4866e5728b"
      },
      {
       "type": "choice",
       "value": "aaa0747d-a23c-4552-ab52-6ffd9a4a2814"
      }
     ]
    }
   },
   {
    "to": "2fb97af4-3779-4cc1-b244-7b90b96d40c6",
    "toType": "field",
    "if": {
     "op": "always",
     "vars": []
    }
   }
  ],
  "781656f6-f4ad-4997-8b38-05747029fe22": [
   {
    "to": "bd022423-a39f-44ec-8ad2-7ce7574608de",
    "toType": "field",
    "if": {
     "op": "and",
     "vars": [
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
        },
        {
         "type": "choice",
         "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
        },
        {
         "type": "choice",
         "value": "515844f4-1dd9-4a00-9da2-657b414e5422"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "631b2803-75fe-4756-913e-843a263fd914"
        },
        {
         "type": "choice",
         "value": "b6b66ffb-b119-41f4-aab2-a4601a43bd81"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "42ed1340-ad07-40e6-9bab-17593c18a303",
    "toType": "field",
    "if": {
     "op": "and",
     "vars": [
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
        },
        {
         "type": "choice",
         "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
        },
        {
         "type": "choice",
         "value": "67d98681-3d6b-4b71-a208-c6189975ab8c"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "631b2803-75fe-4756-913e-843a263fd914"
        },
        {
         "type": "choice",
         "value": "b6b66ffb-b119-41f4-aab2-a4601a43bd81"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "ad1fc81a-ff54-48dd-a536-0d6754f1ef95",
    "toType": "field",
    "if": {
     "op": "or",
     "vars": [
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
          },
          {
           "type": "choice",
           "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "b6b66ffb-b119-41f4-aab2-a4601a43bd81"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
          },
          {
           "type": "choice",
           "value": "cf21c200-b754-48d9-93ed-8fd499f07be3"
          }
         ]
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
        },
        {
         "type": "choice",
         "value": "251931f8-c82b-4d34-9fc0-b18c283d6d04"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "fc30d659-b766-4d94-aefb-ddc69a6ea207",
    "toType": "field",
    "if": {
     "op": "and",
     "vars": [
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
        },
        {
         "type": "choice",
         "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "631b2803-75fe-4756-913e-843a263fd914"
        },
        {
         "type": "choice",
         "value": "b6b66ffb-b119-41f4-aab2-a4601a43bd81"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
        },
        {
         "type": "choice",
         "value": "896fd25b-b25e-4aba-8c80-eab038101921"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "a85ac9e1-14d3-48f3-ba42-641db404cd42",
    "toType": "field",
    "if": {
     "op": "and",
     "vars": [
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
        },
        {
         "type": "choice",
         "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "631b2803-75fe-4756-913e-843a263fd914"
        },
        {
         "type": "choice",
         "value": "b6b66ffb-b119-41f4-aab2-a4601a43bd81"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
        },
        {
         "type": "choice",
         "value": "a689cfc0-6dad-40f7-8128-3877ab484169"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "2fb97af4-3779-4cc1-b244-7b90b96d40c6",
    "toType": "field",
    "if": {
     "op": "always",
     "vars": []
    }
   }
  ],
  "1b06c17f-6a58-4e6a-a472-7b50120dd369": [
   {
    "to": "bd022423-a39f-44ec-8ad2-7ce7574608de",
    "toType": "field",
    "if": {
     "op": "and",
     "vars": [
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
        },
        {
         "type": "choice",
         "value": "350f2d01-9c99-47cc-ae0f-97c1faca1db0"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "3850a1ef-5c36-4dde-a22d-f1f70712035a"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "ad1fc81a-ff54-48dd-a536-0d6754f1ef95",
    "toType": "field",
    "if": {
     "op": "or",
     "vars": [
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
          },
          {
           "type": "choice",
           "value": "350f2d01-9c99-47cc-ae0f-97c1faca1db0"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
          },
          {
           "type": "choice",
           "value": "e8d0afea-2132-4984-9692-cc9322944d67"
          }
         ]
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "adf041c9-12ad-45f7-ba1d-45729a3d043a"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "8e3f6d54-9f15-4051-af65-8e9fa7d4f00e"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "bd022423-a39f-44ec-8ad2-7ce7574608de",
    "toType": "field",
    "if": {
     "op": "or",
     "vars": [
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
          },
          {
           "type": "choice",
           "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "f621a412-b0aa-4df7-bc9c-611551390640"
          }
         ]
        }
       ]
      },
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "64b09bcd-fe8a-43b0-80e0-23e684450b8c"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
          },
          {
           "type": "choice",
           "value": "515844f4-1dd9-4a00-9da2-657b414e5422"
          }
         ]
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "3850a1ef-5c36-4dde-a22d-f1f70712035a"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "42ed1340-ad07-40e6-9bab-17593c18a303",
    "toType": "field",
    "if": {
     "op": "or",
     "vars": [
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
          },
          {
           "type": "choice",
           "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
          },
          {
           "type": "choice",
           "value": "67d98681-3d6b-4b71-a208-c6189975ab8c"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "f621a412-b0aa-4df7-bc9c-611551390640"
          }
         ]
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "631b2803-75fe-4756-913e-843a263fd914"
        },
        {
         "type": "choice",
         "value": "64b09bcd-fe8a-43b0-80e0-23e684450b8c"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "ad1fc81a-ff54-48dd-a536-0d6754f1ef95",
    "toType": "field",
    "if": {
     "op": "or",
     "vars": [
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
          },
          {
           "type": "choice",
           "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "f621a412-b0aa-4df7-bc9c-611551390640"
          }
         ]
        }
       ]
      },
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "64b09bcd-fe8a-43b0-80e0-23e684450b8c"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
          },
          {
           "type": "choice",
           "value": "cf21c200-b754-48d9-93ed-8fd499f07be3"
          }
         ]
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
        },
        {
         "type": "choice",
         "value": "251931f8-c82b-4d34-9fc0-b18c283d6d04"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "e8d0afea-2132-4984-9692-cc9322944d67"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "adf041c9-12ad-45f7-ba1d-45729a3d043a"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "8e3f6d54-9f15-4051-af65-8e9fa7d4f00e"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "fc30d659-b766-4d94-aefb-ddc69a6ea207",
    "toType": "field",
    "if": {
     "op": "or",
     "vars": [
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
          },
          {
           "type": "choice",
           "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
          },
          {
           "type": "choice",
           "value": "896fd25b-b25e-4aba-8c80-eab038101921"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "f621a412-b0aa-4df7-bc9c-611551390640"
          }
         ]
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "631b2803-75fe-4756-913e-843a263fd914"
        },
        {
         "type": "choice",
         "value": "64b09bcd-fe8a-43b0-80e0-23e684450b8c"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "a85ac9e1-14d3-48f3-ba42-641db404cd42",
    "toType": "field",
    "if": {
     "op": "or",
     "vars": [
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
          },
          {
           "type": "choice",
           "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
          },
          {
           "type": "choice",
           "value": "a689cfc0-6dad-40f7-8128-3877ab484169"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "f621a412-b0aa-4df7-bc9c-611551390640"
          }
         ]
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "631b2803-75fe-4756-913e-843a263fd914"
        },
        {
         "type": "choice",
         "value": "64b09bcd-fe8a-43b0-80e0-23e684450b8c"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "2fb97af4-3779-4cc1-b244-7b90b96d40c6",
    "toType": "field",
    "if": {
     "op": "always",
     "vars": []
    }
   }
  ],
  "e55df8f6-8be1-4805-b2d3-2e78c95aa425": [
   {
    "to": "bd022423-a39f-44ec-8ad2-7ce7574608de",
    "toType": "field",
    "if": {
     "op": "or",
     "vars": [
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
          },
          {
           "type": "choice",
           "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "f621a412-b0aa-4df7-bc9c-611551390640"
          }
         ]
        }
       ]
      },
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "64b09bcd-fe8a-43b0-80e0-23e684450b8c"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
          },
          {
           "type": "choice",
           "value": "515844f4-1dd9-4a00-9da2-657b414e5422"
          }
         ]
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "3850a1ef-5c36-4dde-a22d-f1f70712035a"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "42ed1340-ad07-40e6-9bab-17593c18a303",
    "toType": "field",
    "if": {
     "op": "or",
     "vars": [
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
          },
          {
           "type": "choice",
           "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "f621a412-b0aa-4df7-bc9c-611551390640"
          }
         ]
        }
       ]
      },
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "64b09bcd-fe8a-43b0-80e0-23e684450b8c"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
          },
          {
           "type": "choice",
           "value": "67d98681-3d6b-4b71-a208-c6189975ab8c"
          }
         ]
        }
       ]
      }
     ]
    }
   },
   {
    "to": "ad1fc81a-ff54-48dd-a536-0d6754f1ef95",
    "toType": "field",
    "if": {
     "op": "or",
     "vars": [
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
          },
          {
           "type": "choice",
           "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "f621a412-b0aa-4df7-bc9c-611551390640"
          }
         ]
        }
       ]
      },
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "64b09bcd-fe8a-43b0-80e0-23e684450b8c"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
          },
          {
           "type": "choice",
           "value": "cf21c200-b754-48d9-93ed-8fd499f07be3"
          }
         ]
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
        },
        {
         "type": "choice",
         "value": "251931f8-c82b-4d34-9fc0-b18c283d6d04"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "e8d0afea-2132-4984-9692-cc9322944d67"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "adf041c9-12ad-45f7-ba1d-45729a3d043a"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "8e3f6d54-9f15-4051-af65-8e9fa7d4f00e"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "fc30d659-b766-4d94-aefb-ddc69a6ea207",
    "toType": "field",
    "if": {
     "op": "or",
     "vars": [
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
          },
          {
           "type": "choice",
           "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
          },
          {
           "type": "choice",
           "value": "896fd25b-b25e-4aba-8c80-eab038101921"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "f621a412-b0aa-4df7-bc9c-611551390640"
          }
         ]
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "631b2803-75fe-4756-913e-843a263fd914"
        },
        {
         "type": "choice",
         "value": "64b09bcd-fe8a-43b0-80e0-23e684450b8c"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "a85ac9e1-14d3-48f3-ba42-641db404cd42",
    "toType": "field",
    "if": {
     "op": "or",
     "vars": [
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
          },
          {
           "type": "choice",
           "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
          },
          {
           "type": "choice",
           "value": "a689cfc0-6dad-40f7-8128-3877ab484169"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "f621a412-b0aa-4df7-bc9c-611551390640"
          }
         ]
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "631b2803-75fe-4756-913e-843a263fd914"
        },
        {
         "type": "choice",
         "value": "64b09bcd-fe8a-43b0-80e0-23e684450b8c"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "2fb97af4-3779-4cc1-b244-7b90b96d40c6",
    "toType": "field",
    "if": {
     "op": "always",
     "vars": []
    }
   }
  ],
  "42ed1340-ad07-40e6-9bab-17593c18a303": [
   {
    "to": "ad1fc81a-ff54-48dd-a536-0d6754f1ef95",
    "toType": "field",
    "if": {
     "op": "or",
     "vars": [
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
          },
          {
           "type": "choice",
           "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "b6b66ffb-b119-41f4-aab2-a4601a43bd81"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
          },
          {
           "type": "choice",
           "value": "cf21c200-b754-48d9-93ed-8fd499f07be3"
          }
         ]
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
        },
        {
         "type": "choice",
         "value": "251931f8-c82b-4d34-9fc0-b18c283d6d04"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "ad1fc81a-ff54-48dd-a536-0d6754f1ef95",
    "toType": "field",
    "if": {
     "op": "or",
     "vars": [
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
          },
          {
           "type": "choice",
           "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "f621a412-b0aa-4df7-bc9c-611551390640"
          }
         ]
        }
       ]
      },
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "64b09bcd-fe8a-43b0-80e0-23e684450b8c"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
          },
          {
           "type": "choice",
           "value": "cf21c200-b754-48d9-93ed-8fd499f07be3"
          }
         ]
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
        },
        {
         "type": "choice",
         "value": "251931f8-c82b-4d34-9fc0-b18c283d6d04"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "e8d0afea-2132-4984-9692-cc9322944d67"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "adf041c9-12ad-45f7-ba1d-45729a3d043a"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "8e3f6d54-9f15-4051-af65-8e9fa7d4f00e"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "fc30d659-b766-4d94-aefb-ddc69a6ea207",
    "toType": "field",
    "if": {
     "op": "and",
     "vars": [
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
        },
        {
         "type": "choice",
         "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "631b2803-75fe-4756-913e-843a263fd914"
        },
        {
         "type": "choice",
         "value": "b6b66ffb-b119-41f4-aab2-a4601a43bd81"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
        },
        {
         "type": "choice",
         "value": "896fd25b-b25e-4aba-8c80-eab038101921"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "a85ac9e1-14d3-48f3-ba42-641db404cd42",
    "toType": "field",
    "if": {
     "op": "and",
     "vars": [
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
        },
        {
         "type": "choice",
         "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "631b2803-75fe-4756-913e-843a263fd914"
        },
        {
         "type": "choice",
         "value": "b6b66ffb-b119-41f4-aab2-a4601a43bd81"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
        },
        {
         "type": "choice",
         "value": "a689cfc0-6dad-40f7-8128-3877ab484169"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "fc30d659-b766-4d94-aefb-ddc69a6ea207",
    "toType": "field",
    "if": {
     "op": "or",
     "vars": [
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
          },
          {
           "type": "choice",
           "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
          },
          {
           "type": "choice",
           "value": "896fd25b-b25e-4aba-8c80-eab038101921"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "f621a412-b0aa-4df7-bc9c-611551390640"
          }
         ]
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "631b2803-75fe-4756-913e-843a263fd914"
        },
        {
         "type": "choice",
         "value": "64b09bcd-fe8a-43b0-80e0-23e684450b8c"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "a85ac9e1-14d3-48f3-ba42-641db404cd42",
    "toType": "field",
    "if": {
     "op": "or",
     "vars": [
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
          },
          {
           "type": "choice",
           "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
          },
          {
           "type": "choice",
           "value": "a689cfc0-6dad-40f7-8128-3877ab484169"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "f621a412-b0aa-4df7-bc9c-611551390640"
          }
         ]
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "631b2803-75fe-4756-913e-843a263fd914"
        },
        {
         "type": "choice",
         "value": "64b09bcd-fe8a-43b0-80e0-23e684450b8c"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "2fb97af4-3779-4cc1-b244-7b90b96d40c6",
    "toType": "field",
    "if": {
     "op": "always",
     "vars": []
    }
   }
  ],
  "ad1fc81a-ff54-48dd-a536-0d6754f1ef95": [
   {
    "to": "fc30d659-b766-4d94-aefb-ddc69a6ea207",
    "toType": "field",
    "if": {
     "op": "and",
     "vars": [
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
        },
        {
         "type": "choice",
         "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "631b2803-75fe-4756-913e-843a263fd914"
        },
        {
         "type": "choice",
         "value": "b6b66ffb-b119-41f4-aab2-a4601a43bd81"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
        },
        {
         "type": "choice",
         "value": "896fd25b-b25e-4aba-8c80-eab038101921"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "fc30d659-b766-4d94-aefb-ddc69a6ea207",
    "toType": "field",
    "if": {
     "op": "or",
     "vars": [
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
          },
          {
           "type": "choice",
           "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "f621a412-b0aa-4df7-bc9c-611551390640"
          }
         ]
        }
       ]
      },
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "64b09bcd-fe8a-43b0-80e0-23e684450b8c"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
          },
          {
           "type": "choice",
           "value": "896fd25b-b25e-4aba-8c80-eab038101921"
          }
         ]
        }
       ]
      }
     ]
    }
   },
   {
    "to": "a85ac9e1-14d3-48f3-ba42-641db404cd42",
    "toType": "field",
    "if": {
     "op": "and",
     "vars": [
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
        },
        {
         "type": "choice",
         "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "631b2803-75fe-4756-913e-843a263fd914"
        },
        {
         "type": "choice",
         "value": "b6b66ffb-b119-41f4-aab2-a4601a43bd81"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
        },
        {
         "type": "choice",
         "value": "a689cfc0-6dad-40f7-8128-3877ab484169"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "a85ac9e1-14d3-48f3-ba42-641db404cd42",
    "toType": "field",
    "if": {
     "op": "or",
     "vars": [
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
          },
          {
           "type": "choice",
           "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "f621a412-b0aa-4df7-bc9c-611551390640"
          }
         ]
        }
       ]
      },
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "64b09bcd-fe8a-43b0-80e0-23e684450b8c"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
          },
          {
           "type": "choice",
           "value": "a689cfc0-6dad-40f7-8128-3877ab484169"
          }
         ]
        }
       ]
      }
     ]
    }
   },
   {
    "to": "2fb97af4-3779-4cc1-b244-7b90b96d40c6",
    "toType": "field",
    "if": {
     "op": "always",
     "vars": []
    }
   }
  ],
  "9b28bfe4-5070-49f7-8fd9-fd6dc0dca973": [
   {
    "to": "bcc5c458-ee9b-4ca0-b735-a57ef1347a2f",
    "toType": "field",
    "if": {
     "op": "is",
     "vars": [
      {
       "type": "field",
       "value": "9b28bfe4-5070-49f7-8fd9-fd6dc0dca973"
      },
      {
       "type": "choice",
       "value": "f75365e5-183e-4053-a370-bf5dd789b196"
      }
     ]
    }
   },
   {
    "to": "bb2d0ae1-0437-47f8-bd53-61b1f40d3ca9",
    "toType": "field",
    "if": {
     "op": "is",
     "vars": [
      {
       "type": "field",
       "value": "9b28bfe4-5070-49f7-8fd9-fd6dc0dca973"
      },
      {
       "type": "choice",
       "value": "7527415b-2fd8-4551-afd6-c683c20d4f95"
      }
     ]
    }
   }
  ],
  "fc30d659-b766-4d94-aefb-ddc69a6ea207": [
   {
    "to": "a85ac9e1-14d3-48f3-ba42-641db404cd42",
    "toType": "field",
    "if": {
     "op": "and",
     "vars": [
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
        },
        {
         "type": "choice",
         "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "631b2803-75fe-4756-913e-843a263fd914"
        },
        {
         "type": "choice",
         "value": "b6b66ffb-b119-41f4-aab2-a4601a43bd81"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
        },
        {
         "type": "choice",
         "value": "a689cfc0-6dad-40f7-8128-3877ab484169"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "a85ac9e1-14d3-48f3-ba42-641db404cd42",
    "toType": "field",
    "if": {
     "op": "or",
     "vars": [
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
          },
          {
           "type": "choice",
           "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
          },
          {
           "type": "choice",
           "value": "a689cfc0-6dad-40f7-8128-3877ab484169"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "f621a412-b0aa-4df7-bc9c-611551390640"
          }
         ]
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "631b2803-75fe-4756-913e-843a263fd914"
        },
        {
         "type": "choice",
         "value": "64b09bcd-fe8a-43b0-80e0-23e684450b8c"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "2fb97af4-3779-4cc1-b244-7b90b96d40c6",
    "toType": "field",
    "if": {
     "op": "always",
     "vars": []
    }
   }
  ],
  "bd022423-a39f-44ec-8ad2-7ce7574608de": [
   {
    "to": "42ed1340-ad07-40e6-9bab-17593c18a303",
    "toType": "field",
    "if": {
     "op": "and",
     "vars": [
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
        },
        {
         "type": "choice",
         "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
        },
        {
         "type": "choice",
         "value": "67d98681-3d6b-4b71-a208-c6189975ab8c"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "631b2803-75fe-4756-913e-843a263fd914"
        },
        {
         "type": "choice",
         "value": "b6b66ffb-b119-41f4-aab2-a4601a43bd81"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "ad1fc81a-ff54-48dd-a536-0d6754f1ef95",
    "toType": "field",
    "if": {
     "op": "or",
     "vars": [
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
          },
          {
           "type": "choice",
           "value": "350f2d01-9c99-47cc-ae0f-97c1faca1db0"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
          },
          {
           "type": "choice",
           "value": "e8d0afea-2132-4984-9692-cc9322944d67"
          }
         ]
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "adf041c9-12ad-45f7-ba1d-45729a3d043a"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "8e3f6d54-9f15-4051-af65-8e9fa7d4f00e"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "42ed1340-ad07-40e6-9bab-17593c18a303",
    "toType": "field",
    "if": {
     "op": "and",
     "vars": [
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
        },
        {
         "type": "choice",
         "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
        },
        {
         "type": "choice",
         "value": "67d98681-3d6b-4b71-a208-c6189975ab8c"
        }
       ]
      },
      {
       "op": "is_not",
       "vars": [
        {
         "type": "field",
         "value": "631b2803-75fe-4756-913e-843a263fd914"
        },
        {
         "type": "choice",
         "value": "b6b66ffb-b119-41f4-aab2-a4601a43bd81"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "ad1fc81a-ff54-48dd-a536-0d6754f1ef95",
    "toType": "field",
    "if": {
     "op": "or",
     "vars": [
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
          },
          {
           "type": "choice",
           "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "b6b66ffb-b119-41f4-aab2-a4601a43bd81"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
          },
          {
           "type": "choice",
           "value": "cf21c200-b754-48d9-93ed-8fd499f07be3"
          }
         ]
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
        },
        {
         "type": "choice",
         "value": "251931f8-c82b-4d34-9fc0-b18c283d6d04"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "fc30d659-b766-4d94-aefb-ddc69a6ea207",
    "toType": "field",
    "if": {
     "op": "and",
     "vars": [
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
        },
        {
         "type": "choice",
         "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "631b2803-75fe-4756-913e-843a263fd914"
        },
        {
         "type": "choice",
         "value": "b6b66ffb-b119-41f4-aab2-a4601a43bd81"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
        },
        {
         "type": "choice",
         "value": "896fd25b-b25e-4aba-8c80-eab038101921"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "a85ac9e1-14d3-48f3-ba42-641db404cd42",
    "toType": "field",
    "if": {
     "op": "and",
     "vars": [
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
        },
        {
         "type": "choice",
         "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "631b2803-75fe-4756-913e-843a263fd914"
        },
        {
         "type": "choice",
         "value": "b6b66ffb-b119-41f4-aab2-a4601a43bd81"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
        },
        {
         "type": "choice",
         "value": "a689cfc0-6dad-40f7-8128-3877ab484169"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "2fb97af4-3779-4cc1-b244-7b90b96d40c6",
    "toType": "field",
    "if": {
     "op": "is",
     "vars": [
      {
       "type": "field",
       "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
      },
      {
       "type": "choice",
       "value": "350f2d01-9c99-47cc-ae0f-97c1faca1db0"
      }
     ]
    }
   },
   {
    "to": "ad1fc81a-ff54-48dd-a536-0d6754f1ef95",
    "toType": "field",
    "if": {
     "op": "or",
     "vars": [
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
          },
          {
           "type": "choice",
           "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
          },
          {
           "type": "choice",
           "value": "cf21c200-b754-48d9-93ed-8fd499f07be3"
          }
         ]
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
        },
        {
         "type": "choice",
         "value": "251931f8-c82b-4d34-9fc0-b18c283d6d04"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "e8d0afea-2132-4984-9692-cc9322944d67"
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
        },
        {
         "type": "choice",
         "value": "adf041c9-12ad-45f7-ba1d-45729a3d043a"
        }
       ]
      },
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "2604c804-cffa-4015-8221-0089e7ce70ab"
          },
          {
           "type": "choice",
           "value": "8e3f6d54-9f15-4051-af65-8e9fa7d4f00e"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "f621a412-b0aa-4df7-bc9c-611551390640"
          }
         ]
        }
       ]
      },
      {
       "op": "is",
       "vars": [
        {
         "type": "field",
         "value": "631b2803-75fe-4756-913e-843a263fd914"
        },
        {
         "type": "choice",
         "value": "64b09bcd-fe8a-43b0-80e0-23e684450b8c"
        }
       ]
      }
     ]
    }
   },
   {
    "to": "fc30d659-b766-4d94-aefb-ddc69a6ea207",
    "toType": "field",
    "if": {
     "op": "or",
     "vars": [
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
          },
          {
           "type": "choice",
           "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "f621a412-b0aa-4df7-bc9c-611551390640"
          }
         ]
        }
       ]
      },
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "64b09bcd-fe8a-43b0-80e0-23e684450b8c"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
          },
          {
           "type": "choice",
           "value": "896fd25b-b25e-4aba-8c80-eab038101921"
          }
         ]
        }
       ]
      }
     ]
    }
   },
   {
    "to": "a85ac9e1-14d3-48f3-ba42-641db404cd42",
    "toType": "field",
    "if": {
     "op": "or",
     "vars": [
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "3ea1ea2e-a6bc-409e-b0ac-131ae70122bf"
          },
          {
           "type": "choice",
           "value": "9eb30e7f-98a3-4614-a8be-24a29dd3595f"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "f621a412-b0aa-4df7-bc9c-611551390640"
          }
         ]
        }
       ]
      },
      {
       "op": "and",
       "vars": [
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "631b2803-75fe-4756-913e-843a263fd914"
          },
          {
           "type": "choice",
           "value": "64b09bcd-fe8a-43b0-80e0-23e684450b8c"
          }
         ]
        },
        {
         "op": "is",
         "vars": [
          {
           "type": "field",
           "value": "788c134d-e5c5-4143-961a-3ebb177886b6"
          },
          {
           "type": "choice",
           "value": "a689cfc0-6dad-40f7-8128-3877ab484169"
          }
         ]
        }
       ]
      }
     ]
    }
   },
   {
    "to": "2fb97af4-3779-4cc1-b244-7b90b96d40c6",
    "toType": "field",
    "if": {
     "op": "always",
     "vars": []
    }
   }
  ],
  "a85ac9e1-14d3-48f3-ba42-641db404cd42": [
   {
    "to": "2fb97af4-3779-4cc1-b244-7b90b96d40c6",
    "toType": "field",
    "if": {
     "op": "always",
     "vars": []
    }
   }
  ],
  "4399e884-f02b-4348-a5b5-ddac6e7cb7f3": [
   {
    "to": "2fb97af4-3779-4cc1-b244-7b90b96d40c6",
    "toType": "field",
    "if": {
     "op": "always",
     "vars": []
    }
   }
  ],
  "2fb97af4-3779-4cc1-b244-7b90b96d40c6": [
   {
    "to": "0b4e8011-2415-4530-b308-337d4ddcf7cb",
    "toType": "field",
    "if": {
     "op": "always",
     "vars": []
    }
   }
  ],
  "3698846e-a935-429e-82ae-328385f675e9": [
   {
    "to": "bb2d0ae1-0437-47f8-bd53-61b1f40d3ca9",
    "toType": "field",
    "if": {
     "op": "always",
     "vars": []
    }
   }
  ],
  "bb2d0ae1-0437-47f8-bd53-61b1f40d3ca9": [
   {
    "to": "150d3ea6-0bc5-4044-9c64-a014a8599b13",
    "toType": "field",
    "if": {
     "op": "always",
     "vars": []
    }
   }
  ],
  "150d3ea6-0bc5-4044-9c64-a014a8599b13": [
   {
    "to": "0b4e8011-2415-4530-b308-337d4ddcf7cb",
    "toType": "field",
    "if": {
     "op": "always",
     "vars": []
    }
   }
  ],
  "bcc5c458-ee9b-4ca0-b735-a57ef1347a2f": [
   {
    "to": "9a9bc554-3714-4542-a81a-189d3f78b620",
    "toType": "field",
    "if": {
     "op": "always",
     "vars": []
    }
   }
  ],
  "9a9bc554-3714-4542-a81a-189d3f78b620": [
   {
    "to": "0b4e8011-2415-4530-b308-337d4ddcf7cb",
    "toType": "field",
    "if": {
     "op": "always",
     "vars": []
    }
   }
  ],
  "e2229088-1873-474e-a321-52d1079e6cbf": [
   {
    "to": "baf4b2e8-c8cb-40aa-9d32-c410ddb00099",
    "toType": "field",
    "if": {
     "op": "always",
     "vars": []
    }
   }
  ],
  "baf4b2e8-c8cb-40aa-9d32-c410ddb00099": [
   {
    "to": "2fb97af4-3779-4cc1-b244-7b90b96d40c6",
    "toType": "field",
    "if": {
     "op": "always",
     "vars": []
    }
   }
  ],
  "ac24aad5-882b-489b-a8e2-e7624abca99d": [
   {
    "to": "631b2803-75fe-4756-913e-843a263fd914",
    "toType": "field",
    "if": {
     "op": "always",
     "vars": []
    }
   }
  ]
 }
};
