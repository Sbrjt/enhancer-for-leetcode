import { wireClangdModel } from '@/utils/clangd'
import { wirePyrightModel } from '@/utils/pyright'
import elementReady from 'element-ready'

const OPTIONS = {
	quickSuggestions: { other: true },
	suggestOnTriggerCharacters: true,
	selectionHighlight: true,
	bracketPairColorization: { enabled: true },
	wordBasedSuggestions: 'allDocuments',
}

export default defineUnlistedScript(async () => {
	await elementReady('.monaco-editor', { stopOnDomReady: false })

	const editors = window.monaco.editor.getEditors?.() || []

	for (const editor of editors) {
		editor.updateOptions(OPTIONS)
		editor.onDidChangeConfiguration(() => editor.updateOptions(OPTIONS))

		const model = editor.getModel()

		if (!model) return

		const language = model.getLanguageId()

		if (language === 'python3') {
			wirePyrightModel(editor, model)
		}

		if (language === 'cpp') {
			wireClangdModel(editor, model)
		}
	}
})

/* 
Language servers:
- Pyright (Python)
- clangd (C/C++) 

They provide language features such as autocomplete and diagnostics (errors/warnings shown as squiggly underlines)
Here, they run inside a Web Worker (This is to prevent them from blocking the main thread)
They connect to Monaco Editor using an lsp-bridge (LSP = Language Server Protocol)
*/
