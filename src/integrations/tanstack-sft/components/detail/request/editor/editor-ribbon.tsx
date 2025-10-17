import { IconButton } from '@/integrations/tanstack-sft/components/icon-button';
import {
	Copy,
	FileText,
	Lightbulb,
	Network,
	Paperclip,
	RotateCcw,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { CollectionItem } from '../../../../collections';
import { CustomPopup } from '../../../custom-popup';
import { HelpDocument } from '../../../help-document';
import { SchemaHierarchy } from '../../../schema-hierarchy';

interface EditorRibbonProps {
	onReset: () => void;
	onAttachFiles: () => void;
	onCopyJson: () => void;
	dataSchema: any;
	item?: CollectionItem;
	onTemplateSelect?: (templateData: any) => void;
}

export function EditorRibbon({
	onReset,
	onAttachFiles,
	onCopyJson,
	dataSchema,
	item,
	onTemplateSelect,
}: EditorRibbonProps) {
	const [showHelp, setShowHelp] = useState(false);
	const [showSchemaHierarchy, setShowSchemaHierarchy] = useState(false);
	const [showTemplates, setShowTemplates] = useState(false);
	const [currentTemplate, setCurrentTemplate] = useState<string | null>(null);
	const helpRef = useRef<HTMLDivElement>(null);
	const schemaRef = useRef<HTMLDivElement>(null);
	const templatesRef = useRef<HTMLDivElement>(null);
	const helpPopupRef = useRef<HTMLDivElement>(null);
	const schemaPopupRef = useRef<HTMLDivElement>(null);
	const templatesPopupRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			const target = event.target as Node;

			if (showHelp) {
				const isClickOnHelpTrigger = helpRef.current?.contains(target);
				const isClickOnHelpPopup = helpPopupRef.current?.contains(target);

				if (!isClickOnHelpTrigger && !isClickOnHelpPopup) {
					setShowHelp(false);
				}
			}

			if (showSchemaHierarchy) {
				const isClickOnSchemaTrigger = schemaRef.current?.contains(target);
				const isClickOnSchemaPopup = schemaPopupRef.current?.contains(target);

				if (!isClickOnSchemaTrigger && !isClickOnSchemaPopup) {
					setShowSchemaHierarchy(false);
				}
			}

			if (showTemplates) {
				const isClickOnTemplatesTrigger = templatesRef.current?.contains(target);
				const isClickOnTemplatesPopup = templatesPopupRef.current?.contains(target);

				if (!isClickOnTemplatesTrigger && !isClickOnTemplatesPopup) {
					setShowTemplates(false);
				}
			}
		};

		if (showHelp || showSchemaHierarchy || showTemplates) {
			document.addEventListener('mousedown', handleClickOutside);
		}

		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, [showHelp, showSchemaHierarchy, showTemplates]);

	useEffect(() => {
		const handleEscape = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				setShowHelp(false);
				setShowSchemaHierarchy(false);
				setShowTemplates(false);
			}
		};

		if (showHelp || showSchemaHierarchy || showTemplates) {
			document.addEventListener('keydown', handleEscape);
		}

		return () => {
			document.removeEventListener('keydown', handleEscape);
		};
	}, [showHelp, showSchemaHierarchy, showTemplates]);

	const handleHelpToggle = () => {
		setShowSchemaHierarchy(false);
		setShowTemplates(false);
		setShowHelp((prev) => !prev);
	};

	const handleSchemaToggle = () => {
		setShowHelp(false);
		setShowTemplates(false);
		setShowSchemaHierarchy((prev) => !prev);
	};

	const handleTemplatesToggle = () => {
		setShowHelp(false);
		setShowSchemaHierarchy(false);
		setShowTemplates((prev) => !prev);
	};

	const handleTemplateSelect = (templateData: any, templateName: string) => {
		onTemplateSelect?.(templateData);
		setCurrentTemplate(templateName);
		setShowTemplates(false);
	};

	const handleReset = () => {
		onReset();
		setCurrentTemplate(null);
	};

	return (
		<div className="px-3 py-2">
			<div className="flex items-center justify-between">
				<div className="flex items-center gap-2">
					<div className="flex items-center gap-1">
						<h2>Payload Data</h2>
					</div>
				</div>

				<div className="flex items-center gap-2">
					<IconButton icon={RotateCcw} onClick={handleReset} />
					<IconButton icon={Copy} onClick={onCopyJson} />
					<IconButton icon={Paperclip} onClick={onAttachFiles} />

					{/* Template selector - consistent with other buttons */}
					{item?.templates && item.templates.length > 0 && (
						<div className="relative" ref={templatesRef}>
							<IconButton
								icon={FileText}
								onClick={handleTemplatesToggle}
								isActive={showTemplates}
							/>
							{showTemplates && (
								<CustomPopup
									onClose={() => setShowTemplates(false)}
									width="250px"
									triggerRef={templatesRef}
									popupRef={templatesPopupRef}
									title="Templates"
								>
									<div className="space-y-1">
										{item.templates.map((template) => (
											<button
												key={template.name}
												type="button"
												onClick={() => handleTemplateSelect(template.data, template.name)}
												className={`w-full text-left px-3 py-2 text-sm rounded transition-colors ${
													currentTemplate === template.name
														? 'bg-[#0066cc]/20 hover:bg-[#0066cc]/30 text-white'
														: 'hover:bg-[#2c2c2c] hover:text-white text-[#8e8e93]'
												}`}
											>
												<div className="font-medium">{template.name}</div>
											</button>
										))}
									</div>
								</CustomPopup>
							)}
						</div>
					)}

					{dataSchema && (
						<div className="relative" ref={schemaRef}>
							<IconButton
								icon={Network}
								onClick={handleSchemaToggle}
								isActive={showSchemaHierarchy}
							/>
							{showSchemaHierarchy && (
								<CustomPopup
									onClose={() => setShowSchemaHierarchy(false)}
									width="600px"
									triggerRef={schemaRef}
									popupRef={schemaPopupRef}
									title="Schema Hierarchy"
								>
									<SchemaHierarchy dataSchema={dataSchema} />
								</CustomPopup>
							)}
						</div>
					)}
					<div className="relative" ref={helpRef}>
						<IconButton
							icon={Lightbulb}
							onClick={handleHelpToggle}
							isActive={showHelp}
						>
							<span className="ml-1">Help</span>
						</IconButton>
						{showHelp && (
							<CustomPopup
								onClose={() => setShowHelp(false)}
								width="500px"
								triggerRef={helpRef}
								popupRef={helpPopupRef}
								title="Help"
							>
								<HelpDocument />
							</CustomPopup>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
