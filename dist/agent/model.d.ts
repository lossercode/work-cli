export declare enum Role {
    user = "user",
    assistant = "assistant",
    system = "system"
}
export interface Message {
    role: Role;
    content: string;
}
export declare function chatLLM(messages: Message[]): AsyncGenerator<string, void, unknown>;
