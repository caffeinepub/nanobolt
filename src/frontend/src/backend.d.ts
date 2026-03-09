import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface FlavoredImage {
    url: string;
    style: string;
    prompt: string;
}
export interface backendInterface {
    generateImage(prompt: string, style: string): Promise<FlavoredImage>;
}
