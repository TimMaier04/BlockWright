export interface TestResult {
    status: "success" | "failure";
    message?: string;
    invalidBlocklyID?: string;
}

export interface TargetElement {
    getBy: string;
    value: string;
    exact?: boolean;
}

export interface TestNode {
    type: 'structure' | 'action' | 'assertion';
    subType: string;
    value: any;
    target?: TargetElement;
    sequence?: TestNode[];
    blocklyId?: string;
}

export interface TestConfig {
    browsers: ('firefox' | 'chromium')[];
    retries: number;
    sequence: TestNode[];
    editorState: any;
}