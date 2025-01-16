import React from 'react'
import CodeMirror from '@uiw/react-codemirror'
import { monokai } from '@uiw/codemirror-theme-monokai'
import { javascript } from '@codemirror/lang-javascript'
import { html } from '@codemirror/lang-html'
import { css } from '@codemirror/lang-css'
import { json } from '@codemirror/lang-json'

interface EditorProps {
    file: { path: string; content: string } | null
    onEdit: (value: string) => void
}

const Editor: React.FC<EditorProps> = ({ file, onEdit }) => {
    const getLanguage = (fileName: string) => {
        const extension = fileName.split('.').pop()?.toLowerCase()
        switch (extension) {
            case 'js':
            case 'jsx':
            case 'ts':
            case 'tsx':
                return javascript()
            case 'html':
                return html()
            case 'css':
                return css()
            case 'json':
                return json()
            default:
                return javascript()
        }
    }

    if (!file) {
        return (
            <div className="w-full h-full flex items-center justify-center text-gray-500">
                Select a file to edit
            </div>
        )
    }

    return (
        <CodeMirror
            value={file.content}
            height="100%"
            extensions={[getLanguage(file.path)]}
            onChange={onEdit}
            theme={monokai}
        />
    )
}

export default Editor
