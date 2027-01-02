import { getDebugInfo } from './lib'

export default function useBugReportUrl() {
	const [url, setUrl] = useState<string>()

	async function load() {
		const debugInfo = await getDebugInfo()
		const bugUrl = new URL(
			'https://github.com/Sbrjt/enhancer-for-leetcode/issues/new',
		)

		bugUrl.searchParams.set('template', 'bug_report.yml')
		bugUrl.searchParams.set(
			'debug-logs',
			` \`\`\`json\n${JSON.stringify(debugInfo, null, 2)}\n\`\`\``,
		)

		setUrl(bugUrl.toString())
	}

	useEffect(() => {
		load()
	}, [])

	return url
}
