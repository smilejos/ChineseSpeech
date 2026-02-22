import { Injectable } from '@angular/core';

export interface Token {
    type: 'char' | 'punct';
    char: string;        // 漢字 or 標點
    bopomofo: string;   // 注音（標點為空字串）
}

@Injectable({ providedIn: 'root' })
export class BopomofoParserService {
    /**
     * Parse a single markdown line like:
     *   • 傑 (ㄐㄧㄝˊ) 克 (ㄎㄜˋ) 和 (ㄏㄢˋ) ...
     * into an array of Tokens.
     */
    parseLine(line: string): Token[] {
        const tokens: Token[] = [];
        // Match: any non-space char followed by optional space + (bopomofo)
        // Pattern: captures (char) and optional (bopomofo in parens)
        const re = /(\S)\s*\(([^)]+)\)|(\S)/g;
        let match: RegExpExecArray | null;

        while ((match = re.exec(line)) !== null) {
            if (match[1] !== undefined) {
                // char with bopomofo
                tokens.push({
                    type: 'char',
                    char: match[1],
                    bopomofo: match[2].trim(),
                });
            } else if (match[3] !== undefined) {
                // standalone punctuation / character without bopomofo annotation
                tokens.push({
                    type: 'punct',
                    char: match[3],
                    bopomofo: '',
                });
            }
        }
        return tokens;
    }

    /**
     * Parse the full markdown text into an array of lines,
     * each line being an array of Tokens.
     */
    parseText(text: string): Token[][] {
        return text
            .split('\n')
            .map((line) => this.parseLine(line.trim()))
            .filter((tokens) => tokens.length > 0);
    }
}
