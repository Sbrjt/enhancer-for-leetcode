// AI generated code

import type { editor as MonacoEditor } from 'monaco-editor'
import { MonacoPyrightProvider } from 'monaco-pyright-lsp'
import { fetchPyrightWorker } from './apis'

export async function wirePyrightModel(
	editor: MonacoEditor.ICodeEditor,
	model: MonacoEditor.ITextModel,
) {
	try {
		// Pyright expects 'python', while LeetCode uses 'python3'
		window.monaco.editor.setModelLanguage(model, 'python')

		const provider = await createProvider()
		await provider.setupDiagnostics(
			editor as MonacoEditor.IStandaloneCodeEditor,
		)

		// Sync existing editor content
		await provider.lspClient.updateDocVersion(model.getValue())
	} catch {
		console.error('Error in initiating Pyright')
	}
}

async function createProvider() {
	// The library comes with its own worker (~20 MB)
	// but I don't want this in my extension bundle
	// So, I load the worker from a CDN at runtime
	const worker = await fetchPyrightWorker()

	const provider = new MonacoPyrightProvider(worker, { typeStubs })

	await provider.init(window.monaco as never)
	await provider.lspClient.connection.sendNotification(
		'workspace/didChangeConfiguration',
		{
			settings: {
				python: {
					analysis: {
						diagnosticMode: 'openFilesOnly',
						typeCheckingMode: 'basic',
						stubPath: '/typings',
						typeshedPaths: ['/typeshed-fallback'],
					},
				},
			},
		},
	)

	return provider
}

const typeStubs = {
	'__builtins__.pyi': `
from bisect import *
from collections import *
from functools import *
from heapq import *
from itertools import *
from math import *
from typing import *
from sortedcontainers import * # not working

import bisect
import collections
import copy
import functools
import heapq
import itertools
import math
import random
import re
import string
import sys


class ListNode:
    val: int
    next: Optional["ListNode"]

    def __init__(
        self,
        val: int = 0,
        next: Optional["ListNode"] = None
    ) -> None: ...

class TreeNode:
    val: int
    left: Optional["TreeNode"]
    right: Optional["TreeNode"]

    def __init__(
        self,
        val: int = 0,
        left: Optional["TreeNode"] = None,
        right: Optional["TreeNode"] = None
    ) -> None: ...
`,
}
