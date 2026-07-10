import {translateWorkspaceToTestConfig} from "./blockly/mapper.js"
import { TestResult } from "../runner/ITestConfig.js";
import { buildBlockDefinition, buildToolboxDefinition } from "./blockly/config/BlocklyConfig.js";


// ----- declares types for proper typescript usage ------
declare const Blockly: any;

interface IElectronAPI {
  onTestFinished: (callback: (result: any) => void) => void;
}
declare global {
  interface Window {
    electronAPI: IElectronAPI;
  }
}

// ------------ init toolbox & workspace --------------
let toolbox = buildToolboxDefinition();
let blockDefinition = buildBlockDefinition();

Blockly.defineBlocksWithJsonArray(blockDefinition);
const workspace = Blockly.inject('blocklyDiv', {
  toolbox: toolbox,
  scrollbars: true,
  trashcan: true
});


// ------------- RUN Testdefs -------------------
const runBtn = document.getElementById('runBtn') as HTMLButtonElement;

runBtn.addEventListener('click', () => {
  const allBlocks = workspace.getAllBlocks(false);
    allBlocks.forEach((block: any) => {
        const defColor = blockDefinition.find(c => c.type == block.type);
        if (defColor && defColor.colour !== undefined) {
            block.setColour(defColor.colour);
        }
        block.setWarningText(null);
    });

    const selectedBrowsers = Array.from(document.querySelectorAll('.browser-check:checked')).map((cb: any) => cb.value);
    const retryCount = parseInt((document.getElementById('retry-select') as HTMLInputElement).value) || 0;

    let testConfig = translateWorkspaceToTestConfig(workspace, blockDefinition, retryCount, selectedBrowsers);
    (window as any).electronAPI.runTest(testConfig);
});

// ------------- EXPORT Testdefs -------------------
const exportBtn = document.getElementById('exportBtn') as HTMLButtonElement;
exportBtn.addEventListener('click', () => {
  const selectedBrowsers = Array.from(document.querySelectorAll('.browser-check:checked'))
        .map((cb: any) => cb.value);
    
    const retryCount = parseInt((document.getElementById('retry-select') as HTMLInputElement).value) || 0;
    const testConfig = translateWorkspaceToTestConfig(workspace, blockDefinition, retryCount, selectedBrowsers);
    testConfig.editorState = Blockly.serialization.workspaces.save(workspace);
    
    const dataStr = JSON.stringify(testConfig, null, 2);
    
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    
    link.href = url;
    link.download = `playwright.json`;
    link.click();

    URL.revokeObjectURL(url);
});


// ------------- IMPORT Testdefs -------------------
const loadBtn = document.getElementById('loadBtn') as HTMLButtonElement;
const hiddenInput = document.getElementById('fileInput') as HTMLInputElement;

loadBtn.addEventListener('click', () => hiddenInput.click()); 

hiddenInput.addEventListener('change', (e: any) => {
  workspace.clear();
  const file = e.target.files[0];
  const reader = new FileReader();
  
  reader.onload = (event: any) => {
    const data = JSON.parse(event.target.result);
    
    if(data.editorState) {
        Blockly.serialization.workspaces.load(data.editorState, workspace);
    }
    e.target.value = '';
  };
  reader.readAsText(file);
});

function showMessage(text: string, color: string, timeInMS: number = 4000) {
  const box = document.getElementById("messageBox")!;
  box.innerText = text;
  box.style.display = "block";
  box.style.background = color;
  setTimeout(() => {
    box.style.display = "none";
  }, timeInMS);
}

// handle ipc response to test finish
window.electronAPI.onTestFinished((result: TestResult) => {
  if (result.status != "success") {
    if(result.invalidBlocklyID && result.message) {
        const failedBlock = workspace.getBlockById(result.invalidBlocklyID);
        if (failedBlock) {
            failedBlock.setWarningText(result.message);
            failedBlock.setColour("#e91e63"); 
            showMessage(result.message, "#ee6565", 10000);
        }
      } else {
        showMessage("Unexpected error, please message developer! \n" + result.message, "#ee6565", 15000);
      }
    }else {
      showMessage("Test erfolgreich!", "#6dd364")
    }
   
});