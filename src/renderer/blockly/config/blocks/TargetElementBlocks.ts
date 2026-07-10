const COLOR_TARGET_ELEMENT = 100;

export const targetElementBlocks = [
  {
    "toolboxCategory": "Elementauswahl",
    "type": "getByLocator",
    "subType": "getByLocator",
    "message0": "Locator %1",
    "args0": [
      { "type": "field_input", "name": "VALUE", "text": "#id" },
    ],
    "output": "TargetElement", // Dieser Block hat einen Ausgang links
    "colour": COLOR_TARGET_ELEMENT,
    "tooltip": "Selektion des Elements über technischen locator."
  },
  {
    "toolboxCategory": "Elementauswahl",
    "type": "getByText",
    "subType": "getByText",
    "message0": "%1 Text \"%2\"",
    "args0": [
      { "type": "field_dropdown", "name": "EXACT", "options": [["Exakter", "EXACT_MATCH"], ["Ungefährer", "PARTIAL_MATCH"] ]},
      { "type": "field_input", "name": "VALUE", "text": "speichern" }
    
    ],
    "output": "TargetElement", // Dieser Block hat einen Ausgang links
    "colour": COLOR_TARGET_ELEMENT,
    "tooltip": "Selektion des Elements über technischen locator."
  },
];