import React from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { python } from '@codemirror/lang-python';
import { java } from '@codemirror/lang-java';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { oneDark } from '@codemirror/theme-one-dark';
import { EditorView } from '@codemirror/view';

const Editor = ({ code, language, onChange }) => {
  const getLanguageExtension = () => {
    switch (language) {
      case 'python':
        return [python()];
      case 'java':
        return [java()];
      case 'html':
        return [html()];
      case 'css':
        return [css()];
      case 'javascript':
      case 'typescript':
      default:
        return [javascript({ jsx: true, typescript: language === 'typescript' })];
    }
  };

  return (
    <div className="editor-container">
      <CodeMirror
        value={code}
        height="100%"
        theme={oneDark}
        extensions={[
          getLanguageExtension(),
          EditorView.lineWrapping
        ]}
        onChange={(value) => onChange(value)}
        basicSetup={{
          lineNumbers: true,
          highlightActiveLineGutter: true,
          highlightSpecialChars: true,
          foldGutter: true,
          drawSelection: true,
          dropCursor: true,
          allowMultipleSelections: true,
          indentOnInput: true,
          syntaxHighlighting: true,
          bracketMatching: true,
          closeBrackets: true,
          autocompletion: true,
          rectangularSelection: true,
          crosshairCursor: true,
          highlightActiveLine: true,
          highlightSelectionMatches: true,
        }}
      />
    </div>
  );
};

export default Editor;
