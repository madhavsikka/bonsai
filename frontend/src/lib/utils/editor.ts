import { JSONContent } from '@tiptap/core';

export interface EditorBlock {
    blockId: string;
    text: string;
}

export const collectTextBlocks = (doc: JSONContent): string[] => {
    const blocks: string[] = [];

    if (doc.text) {
        blocks.push(doc.text);
    }
    blocks.push(...(doc.content?.flatMap(collectTextBlocks) ?? []));

    return blocks;
};

export const collectReflectBlocks = (doc: JSONContent): EditorBlock[] => {
    const blocks: EditorBlock[] = [];

    if (doc.attrs?.blockId && doc.type === 'paragraph') {
        const text = collectTextBlocks(doc).join(' ');
        if (text.trim().length > 0) {
            blocks.push({
                blockId: doc.attrs.blockId,
                text: text.trim(),
            });
        }
    }
    blocks.push(...(doc.content?.flatMap(collectReflectBlocks) ?? []));
    return blocks;
};

