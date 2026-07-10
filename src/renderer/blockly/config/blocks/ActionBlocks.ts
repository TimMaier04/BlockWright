const COLOR_ACTION = 160;

export const actionBlocks = [
  {
    "toolboxCategory": "Seiten-Aktionen", // CUSTOM
    "type": "action", // CUSTOM
    "subType": "navigateTo", // CUSTOM
    "message0": "Navigiere zu URL: %1",
    "args0": [{ "type": "field_input", "name": "VALUE", "text": "https://google.com/" }],
    "previousStatement": "LEAF",
    "nextStatement": "LEAF",
    "colour": COLOR_ACTION
  },
  {
    "toolboxCategory": "Maus-Aktionen",
    "type": "action",
    "subType": "click",
    "message0": "Klick auf %1",
    "args0": [
      { "type": "input_value", "name": "TARGET", "check": "TargetElement" }
    ],
    "previousStatement": "LEAF",
    "nextStatement": "LEAF",
    "colour": COLOR_ACTION
  },
  {
    "toolboxCategory": "Tastatur-Aktionen",
    "type": "action",
    "subType": "fillInput",
    "message0": "Schreibe %1 in %2",
    "args0": [
        {
        "type": "field_input",
        "name": "VALUE",
        "text": "Eingabetext..."
        },
        {
        "type": "input_value",
        "name": "TARGET",
        "check": "TargetElement" 
        }
    ],
    "previousStatement": "LEAF",
    "nextStatement": "LEAF",
    "colour": COLOR_ACTION,
    "inputsInline": true // schreibt alles in eine zeile 
  },
  {
    "toolboxCategory": "Tastatur-Aktionen",
    "type": "action",
    "subType": "pressKey",
    "message0": "Drücke Taste %1",
    "args0": [{ "type": "field_input", "name": "VALUE", "text": "Enter" }],
    "previousStatement": "LEAF",
    "nextStatement": "LEAF",
    "colour": COLOR_ACTION
  },
  {
    "toolboxCategory": "Seiten-Aktionen",
    "type": "action",
    "subType": "waitForTimeout",
    "message0": "Warte %1 ms",
    "args0": [{ "type": "field_number", "name": "VALUE", "value": 1000 }],
    "previousStatement": "LEAF",
    "nextStatement": "LEAF",
    "colour": COLOR_ACTION
  },
  {
    "toolboxCategory": "Seiten-Aktionen",
    "type": "action",
    "subType": "setExtraHTTPHeaders",
    "message0": "HTTP Header setzen key: %1 value: %2",
    "args0": [
      { "type": "field_input", "name": "KEY", "text": "user" },
      { "type": "field_input", "name": "VALUE", "text": "name" }
    ],
    "previousStatement": "LEAF",
    "nextStatement": "LEAF",
    "colour": COLOR_ACTION
  }
]