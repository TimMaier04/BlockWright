import { TestNode } from "../ITestConfig";

export class TestError extends Error{
    constructor(public node: TestNode, message: string) {
        super(message);
    }
}