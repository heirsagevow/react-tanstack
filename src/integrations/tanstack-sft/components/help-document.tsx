import { Bookmark, FileText, HelpCircle, TreePine } from 'lucide-react';

export const HelpDocument = () => (
	<div className="space-y-6 text-sm">
		{/* Quick Actions Section */}
		<section className="space-y-3">
			<div className="flex items-center gap-2 pb-2">
				<HelpCircle className="h-4 w-4 text-[#0ea5e9]" />
				<h4 className="font-medium text-white">Quick Actions</h4>
			</div>

			<ul className="ml-4 space-y-2 text-[#8e8e93] list-disc list-inside">
				<li>
					<span className="text-white font-medium">Reset Data</span>
					<span className="ml-2">— Restore sample data from schema</span>
				</li>

				<li>
					<span className="text-white font-medium">Attach Files</span>
					<span className="ml-2">— Upload files for referencing</span>
				</li>

				<li>
					<span className="text-white font-medium">Copy Reference</span>
					<span className="ml-2">— Copy file reference to clipboard</span>
				</li>
			</ul>
		</section>

		{/* Schema Hierarchy Section */}
		<section className="space-y-3">
			<div className="flex items-center gap-2 pb-2">
				<TreePine className="h-4 w-4 text-[#0ea5e9]" />
				<h4 className="font-medium text-white">Schema Hierarchy</h4>
			</div>

			<div className="ml-4 space-y-2 text-[#8e8e93]">
				<p>Navigate through nested schema structures easily:</p>
				<ul className="ml-2 space-y-1 list-disc list-inside">
					<li>Click on object properties to expand nested schemas</li>
					<li>Use breadcrumb navigation to go back to parent levels</li>
					<li>View array items and their schema definitions</li>
					<li>Understand data relationships and structure</li>
				</ul>
			</div>
		</section>

		{/* Templates Section */}
		<section className="space-y-3">
			<div className="flex items-center gap-2 pb-2">
				<Bookmark className="h-4 w-4 text-[#0ea5e9]" />
				<h4 className="font-medium text-white">Payload Templates</h4>
			</div>

			<div className="ml-4 space-y-3 text-[#8e8e93]">
				<p>Speed up testing with predefined payload templates:</p>

				<ul className="ml-2 space-y-2 list-disc list-inside">
					<li>
						<span className="text-white">Quick Fill:</span> Select from predefined
						scenarios instead of manually typing data
					</li>
					<li>
						<span className="text-white">Business Context:</span> Templates include
						realistic business data for common use cases
					</li>
					<li>
						<span className="text-white">One Click:</span> Instantly populate payload
						editor with complete test data
					</li>
					<li>
						<span className="text-white">Multiple Scenarios:</span> Test different
						cases like valid/invalid credentials, edge cases, etc.
					</li>
				</ul>

				<div className="mt-3 p-3 bg-[#2c2c2c] rounded border-l-4 border-[#0ea5e9]">
					<p className="text-xs">
						<span className="text-white font-medium">Tip:</span> Templates are
						available for functions that have predefined test scenarios. Look for the{' '}
						<FileText className="inline h-3 w-3 text-[#0ea5e9]" /> icon in the action
						bar when templates are available.
					</p>
				</div>
			</div>
		</section>

		{/* File References Section */}
		<section className="space-y-3">
			<div className="flex items-center gap-2 pb-2">
				<FileText className="h-4 w-4 text-[#0ea5e9]" />
				<h4 className="font-medium text-white">File References</h4>
			</div>

			<div className="ml-4 space-y-3 text-[#8e8e93]">
				<p>
					Use{' '}
					<code className="text-[#0ea5e9] bg-[#2c2c2c] px-2 py-1 rounded font-mono text-xs">
						@file:filename.ext
					</code>{' '}
					to reference any uploaded file:
				</p>

				<ul className="ml-2 space-y-2 list-disc list-inside">
					<li>
						<span className="text-white">Single file:</span>{' '}
						<code className="text-[#0ea5e9] bg-[#2c2c2c] px-2 py-1 rounded font-mono text-xs">
							"avatar": "@file:photo.jpg"
						</code>
					</li>

					<li>
						<span className="text-white">Multiple files:</span>{' '}
						<code className="text-[#0ea5e9] bg-[#2c2c2c] px-2 py-1 rounded font-mono text-xs">
							["@file:doc1.pdf", "@file:doc2.png"]
						</code>
					</li>
				</ul>
			</div>
		</section>
	</div>
);
