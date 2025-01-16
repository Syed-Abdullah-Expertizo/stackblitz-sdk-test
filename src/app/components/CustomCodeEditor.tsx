'use client'

import React, { useState, useCallback } from 'react'
import { Save } from 'lucide-react'
import Sidebar from './code-editor/Sidebar'
import Editor from './code-editor/Editor'
import { FileSystemItem } from './types'

interface CustomCodeEditorProps {
    code: { [key: string]: FileSystemItem }
    setCode: React.Dispatch<React.SetStateAction<{ [key: string]: FileSystemItem }>>
}

const CustomCodeEditor: React.FC<CustomCodeEditorProps> = ({ code, setCode }) => {
    const [selectedFile, setSelectedFile] = useState<{ path: string; content: string } | null>(null)

    const handleSelectFile = useCallback((path: string, content: string) => {
        setSelectedFile({ path, content })
    }, [])

    const handleEditFile = useCallback((value: string) => {
        if (selectedFile) {
            setSelectedFile(prev => prev ? { ...prev, content: value } : null)
        }
    }, [selectedFile])

    const handleSaveFile = useCallback(() => {
        if (selectedFile) {
            setCode(prevCode => {
                const newCode = { ...prevCode }
                const pathParts = selectedFile.path.split('/')
                let current: any = newCode

                for (let i = 0; i < pathParts.length - 1; i++) {
                    if (!current[pathParts[i]]) {
                        current[pathParts[i]] = {}
                    }
                    current = current[pathParts[i]]
                }

                const fileName = pathParts[pathParts.length - 1]
                if (!current[fileName]) {
                    current[fileName] = { file: { contents: '' } }
                }
                current[fileName].file.contents = selectedFile.content

                return newCode
            })
        }
    }, [selectedFile, setCode])

    return (
        <div className="flex h-screen w-full">
            <Sidebar code={code} onSelectFile={handleSelectFile} />
            <div className="flex-1 flex flex-col">
                <div className="flex justify-between items-center p-2 border-b">
                    <h2 className="text-lg font-semibold">
                        {selectedFile ? `Editing: ${selectedFile.path}` : 'Editor'}
                    </h2>
                    {selectedFile && (
                        <button
                            className="flex items-center bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                            onClick={handleSaveFile}
                        >
                            <Save size={16} className="mr-2" />
                            Save
                        </button>
                    )}
                </div>
                <div className="flex-1">
                    <Editor file={selectedFile} onEdit={handleEditFile} />
                </div>
            </div>
        </div>
    )
}

export default CustomCodeEditor

