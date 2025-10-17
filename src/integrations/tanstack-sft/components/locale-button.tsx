import {
	getLocale,
	setLocale,
	locales as sources,
} from '@/integrations/translate/paraglide/runtime';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface LocaleOption {
	code: string;
	name: string;
	flag: string;
}

const localeData: Record<string, LocaleOption> = {
	en: { code: 'en', name: 'English', flag: '🇺🇸' },
	id: { code: 'id', name: 'Bahasa Indonesia', flag: '🇮🇩' },
	es: { code: 'es', name: 'Español', flag: '🇪🇸' },
	fr: { code: 'fr', name: 'Français', flag: '🇫🇷' },
	de: { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
	ja: { code: 'ja', name: '日本語', flag: '🇯🇵' },
	ko: { code: 'ko', name: '한국어', flag: '🇰🇷' },
	zh: { code: 'zh', name: '中文', flag: '🇨🇳' },
	jv: { code: 'jv', name: 'Basa Jawa', flag: '🇮🇩' },
};

export function LocaleButton() {
	const [isOpen, setIsOpen] = useState(false);
	const [currentLocale, setCurrentLocale] = useState(getLocale());
	const dropdownRef = useRef<HTMLDivElement>(null);
	const buttonRef = useRef<HTMLButtonElement>(null);

	const currentLocaleData = localeData[currentLocale];
	const availableLocales = sources
		.map((code) => localeData[code])
		.filter(Boolean);

	useEffect(() => {
		setCurrentLocale(getLocale());
	}, []);

	useEffect(() => {
		function handleClickOutside(event: MouseEvent) {
			if (
				dropdownRef.current &&
				!dropdownRef.current.contains(event.target as Node) &&
				buttonRef.current &&
				!buttonRef.current.contains(event.target as Node)
			) {
				setIsOpen(false);
			}
		}

		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, []);

	const handleLocaleSelect = (locale: string) => {
		// Use paraglide's setLocale with reload: false to prevent page refresh
		setLocale(locale as any, { reload: true });
		// Update local state to reflect the change
		setCurrentLocale(locale as any);
		setIsOpen(false);
	};

	return (
		<div className="relative">
			<button
				ref={buttonRef}
				type="button"
				onClick={() => setIsOpen(!isOpen)}
				className="h-8 px-3 bg-[#212121] hover:bg-[#353535] rounded-md transition-all duration-200 ease-in-out flex items-center gap-2 text-white text-sm font-medium group"
			>
				<div className="flex items-center gap-2">
					<span
						className="text-base leading-none"
						role="img"
						aria-label={currentLocaleData.name}
					>
						{currentLocaleData.flag}
					</span>
					<span className="hidden sm:inline uppercase font-semibold tracking-wide">
						{currentLocaleData.code}
					</span>
				</div>
				<ChevronDown
					className={`h-3 w-3 text-[#8e8e93] transition-transform duration-200 ${
						isOpen ? 'rotate-180' : ''
					}`}
				/>
			</button>

			{isOpen && (
				<div
					ref={dropdownRef}
					className="absolute right-0 mt-2 w-48 bg-[#212121] border border-[#404040] rounded-lg shadow-xl z-50 py-1 animate-in fade-in-0 zoom-in-95 duration-200"
				>
					<div className="px-3 py-2 border-b border-[#404040]">
						<div className="flex items-center gap-2 text-xs text-[#8e8e93] uppercase tracking-wide font-medium">
							<Globe className="h-3 w-3" />
							Select Language
						</div>
					</div>

					<div className="py-1">
						{availableLocales.map((locale: LocaleOption) => (
							<button
								key={locale.code}
								type="button"
								onClick={() => handleLocaleSelect(locale.code)}
								className={`w-full px-3 py-2 text-left hover:bg-[#353535] transition-colors duration-150 flex items-center gap-3 ${
									currentLocale === locale.code
										? 'bg-[#0066cc]/10 text-[#0066cc]'
										: 'text-white'
								}`}
							>
								<span
									className="text-base leading-none"
									role="img"
									aria-label={locale.name}
								>
									{locale.flag}
								</span>
								<span className="flex-1 text-sm font-medium">{locale.name}</span>
								<span className="text-xs text-[#8e8e93] uppercase font-semibold tracking-wide">
									{locale.code}
								</span>
								{currentLocale === locale.code && (
									<Check className="h-3 w-3 text-[#0066cc]" />
								)}
							</button>
						))}
					</div>
				</div>
			)}
		</div>
	);
}
