// Which language the guest chose on the first screen, and the words that go with it.
import { createContext, useContext } from 'react';
import * as english from './config';
import * as gujarati from './config.gu';

export type Lang = 'en' | 'gu';
export type Text = Pick<typeof english, keyof typeof gujarati>;

export const TEXT: Record<Lang, Text> = { en: english, gu: gujarati };

export const Language = createContext<Lang>('en');

/** A number in the digits of the chosen language: 16 → ૧૬. */
export const digits = (value: number | string, UI: Text['UI']) => String(value).replace(/\d/g, (d) => UI.digits[+d]);

/** The invitation's words in the language the guest chose. */
export const useText = () => TEXT[useContext(Language)];
