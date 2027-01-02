import pkg from '@/../package.json'
import { Switch } from '@/components/ui/switch'
import { reloadTabs } from '@/utils/rpc'
import useBugReportUrl from '@/utils/useBugReport'
import { useFeatureEnabled } from '@/utils/useStore'
import {
	LuBug,
	LuChevronRight,
	LuGithub,
	LuSettings,
	LuStar,
} from 'react-icons/lu'
import { TbBrandDiscord } from 'react-icons/tb'
import { browser } from 'wxt/browser'

function App() {
	const [isEnabled, setIsEnabled] = useFeatureEnabled('enabled')

	const toggleEnabled = () => {
		setIsEnabled(!isEnabled)
		reloadTabs()
	}

	return (
		<>
			<EnableExtension isEnabled={isEnabled ?? true} onToggle={toggleEnabled} />
			<Settings />
			<BMC />
			<Pills />
		</>
	)
}

function EnableExtension({
	isEnabled,
	onToggle,
}: {
	isEnabled: boolean
	onToggle: () => void
}) {
	return (
		<div
			className='flex w-full items-center justify-between rounded-2xl border
				border-white/5 bg-white/5 p-4'
		>
			<div className='flex flex-col'>
				<span className='text-[15px] font-bold'>Enable extension</span>
				<span className='text-xs text-white/40'>Active on this page</span>
			</div>
			<Switch checked={isEnabled} onChange={onToggle} />
		</div>
	)
}

function Settings() {
	return (
		<a
			href={browser.runtime.getURL('/options.html')}
			target='_blank'
			className='flex w-full items-center justify-between rounded-2xl border
				border-white/5 bg-white/5 p-4 text-sm font-bold text-white/90
				transition-all hover:bg-white/10'
		>
			<div className='flex items-center gap-3'>
				<LuSettings size={18} className='text-white/60' />
				Settings
			</div>
			<LuChevronRight
				size={16}
				className='text-white/30 group-hover:text-white/60'
			/>
		</a>
	)
}

function BMC() {
	return (
		<a
			href={pkg.links.funding}
			target='_blank'
			className='h-12 w-full rounded-xl bg-[#FFDD00]'
		>
			<img
				src='/bmc.svg'
				alt='Buy Me A Coffee'
				className='h-full w-full object-contain'
			/>
		</a>
	)
}

function Pills() {
	const bugReportUrl = useBugReportUrl()

	return (
		<div className='mt-1 flex w-full flex-wrap justify-between'>
			<a href={pkg.homepage} target='_blank' className='pill'>
				<LuGithub size={11} />
				GitHub
			</a>

			<a href={bugReportUrl} target='_blank' className='pill'>
				<LuBug size={11} />
				Bug
			</a>

			<a
				href={
					import.meta.env.CHROME ?
						pkg.links.chromeWebStore
					:	pkg.links.firefoxAddon
				}
				target='_blank'
				className='pill'
			>
				<LuStar size={11} />
				Rate
			</a>

			<a href={pkg.links.discord} target='_blank' className='pill'>
				<TbBrandDiscord size={11} />
				Discord
			</a>
		</div>
	)
}

export default App
