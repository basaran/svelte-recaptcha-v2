/// <reference types="svelte" />
import { SvelteComponentTyped } from "svelte";

export interface RecaptchaProps
    extends svelte.JSX.HTMLAttributes<HTMLElementTagNameMap["div"]> {
    /**
     * Google recaptcha site key
     * @default ""
     */
    siteKey?: string;

    /**
     * Badge position of the invisible recaptcha
     * @default "{'bottomright'} | {'bottomleft'} | {'inline'}"
     */
    badge?: string;

    /**
     * Size of the recaptcha widget
     * @default "{'invisible'} | {'normal'} | {'compact'}"
     */
    size?: string;
}

export default class Recaptcha extends SvelteComponentTyped<
    RecaptchaProps,
    {
        success: CustomEvent<any>;
        error: CustomEvent<any>;
        expired: CustomEvent<any>;
        close: CustomEvent<any>;
        ready: CustomEvent<any>;
    }
> {}
