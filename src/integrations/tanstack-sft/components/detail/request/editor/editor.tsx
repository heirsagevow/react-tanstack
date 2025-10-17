import { json, jsonParseLinter } from '@codemirror/lang-json';
import { linter } from '@codemirror/lint';
import { oneDark } from '@codemirror/theme-one-dark';
import { EditorView } from '@codemirror/view';
import CodeMirror from '@uiw/react-codemirror';
import { memo } from 'react';

interface EditorProps {
	value: string;
	onChange?: (value: string) => void;
	readonly?: boolean;
	type?: 'json' | 'text';
	className?: string;
}

const customTheme = EditorView.theme({
	'.cm-editor': {
		backgroundColor: '#212121',
		height: '100%',
	},
	'.cm-scroller': {
		backgroundColor: '#212121',
		overflow: 'auto',
	},
	'.cm-focused .cm-cursor': {
		borderLeftColor: '#ffffff',
	},
	'.cm-focused .cm-selectionBackground, ::selection': {
		backgroundColor: '#404040',
	},
	'.cm-lineNumbers': {
		backgroundColor: '#212121',
		color: '#6d6d6d',
	},
	'.cm-lineNumbers .cm-gutterElement': {
		backgroundColor: '#212121',
		paddingRight: '8px',
	},
	'.cm-activeLineGutter': {
		backgroundColor: '#212121',
		color: '#ffffff',
	},
	'.cm-activeLine': {
		backgroundColor: 'transparent',
	},
});

export const Editor = memo<EditorProps>(
	({ value, onChange, readonly = false, type = 'json', className = '' }) => {
		const getExtensions = () => {
			const extensions = [];

			if (type === 'json') {
				extensions.push(json());
				if (!readonly) {
					extensions.push(linter(jsonParseLinter()));
				}
			}

			if (readonly) {
				extensions.push(
					EditorView.theme({
						'.cm-activeLine': {
							backgroundColor: 'transparent !important',
						},
						'.cm-activeLineGutter': {
							backgroundColor: 'transparent !important',
						},
					}),
				);
			}

			return extensions;
		};

		return (
			<div
				className={`h-full flex flex-col bg-transparent ${readonly ? 'p-0' : 'p-2'} ${className}`}
			>
				<CodeMirror
					value={value}
					onChange={readonly ? undefined : onChange}
					editable={!readonly}
					theme={[oneDark, customTheme]}
					extensions={getExtensions()}
					basicSetup={{
						lineNumbers: true,
						foldGutter: false,
						dropCursor: !readonly,
						allowMultipleSelections: !readonly,
						indentOnInput: !readonly,
						bracketMatching: true,
						closeBrackets: !readonly,
						autocompletion: !readonly,
						highlightSelectionMatches: false,
						searchKeymap: false,
					}}
					className="flex-1"
					style={{
						fontSize: '14px',
						fontFamily:
							'ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace',
						height: '100%',
						backgroundColor: '#212121',
					}}
				/>
			</div>
		);
	},
);

Editor.displayName = 'Editor';
