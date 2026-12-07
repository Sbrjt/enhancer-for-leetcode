// AI-generated code

import { openClangdSession } from '@algoproclub/clangd-wasm'
import type { editor as MonacoEditor } from 'monaco-editor'
import { LspMonacoClient } from 'monaco-lsp-bridge'
import { getClangdWorkerUrl } from './apis'

export async function wireClangdModel(
	editor: MonacoEditor.ICodeEditor,
	model: MonacoEditor.ITextModel,
) {
	try {
		// read by the patched openClangdSession (see wxt.config.ts)
		window.clangdWorkerUrl = getClangdWorkerUrl()

		const session = await openClangdSession({
			uri: model.uri.toString(),
			prelude,
		})

		const client = new LspMonacoClient(session.port, {
			languageSelector: { language: 'cpp' },
		})
		client.connect(window.monaco as never, editor)
	} catch (e) {
		console.error('Error in initiating clangd', e)
	}
}

const prelude = `
#include <bits/stdc++.h>
using namespace std;

struct ListNode {
    int val;
    ListNode *next;
    ListNode() : val(0), next(nullptr) {}
    ListNode(int x) : val(x), next(nullptr) {}
    ListNode(int x, ListNode *next) : val(x), next(next) {}
};

struct TreeNode {
    int val;
    TreeNode *left;
    TreeNode *right;
    TreeNode() : val(0), left(nullptr), right(nullptr) {}
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
    TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
};
`
