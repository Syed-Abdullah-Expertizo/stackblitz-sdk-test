import React, { useState, useCallback } from 'react'
import { FileSystemItem, FileContent, DirectoryContent } from '../types'

interface SearchPanelProps {
    code: { [key: string]: FileSystemItem }
    onSelectFile: (path: string, content: string) => void
}

interface SearchResult {
    path: string
    line: number
    content: string
}

const SearchPanel: React.FC<SearchPanelProps> = ({ code, onSelectFile }) => {
    const [searchTerm, setSearchTerm] = useState('')
    const [searchResults, setSearchResults] = useState<SearchResult[]>([])

    const searchFiles = useCallback((fileSystem: { [key: string]: FileSystemItem }, basePath: string = '') => {
        let results: SearchResult[] = []

        Object.entries(fileSystem).forEach(([name, item]) => {
            const path = basePath ? `${basePath}/${name}` : name

            if ('file' in item && 'contents' in item.file) {
                const content = item.file.contents
                const lines = content.split('\n')
                lines.forEach((line, index) => {
                    if (line.toLowerCase().includes(searchTerm.toLowerCase())) {
                        results.push({
                            path,
                            line: index + 1,
                            content: line.trim()
                        })
                    }
                })
            } else if ('directory' in item) {
                results = results.concat(searchFiles(item.directory, path))
            } else if (typeof item === 'object') {
                results = results.concat(searchFiles(item as { [key: string]: FileSystemItem }, path))
            }
        })

        return results
    }, [searchTerm])

    const handleSearch = useCallback(() => {
        if (searchTerm) {
            const results = searchFiles(code)
            setSearchResults(results)
        } else {
            setSearchResults([])
        }
    }, [searchTerm, code, searchFiles])

    const handleResultClick = useCallback((result: SearchResult) => {
        const pathParts = result.path.split('/')
        let current: FileSystemItem | { [key: string]: FileSystemItem } = code

        for (const part of pathParts) {
            if (typeof current === 'object' && 'file' in current && 'contents' in current.file) {
                onSelectFile(result.path, current.file.contents)
                break
            }
            if (typeof current === 'object' && part in current) {
                current = current[part]
            } else {
                break
            }
        }
    }, [code, onSelectFile])

    return (
        <div className="p-2">
            <div className="flex mb-2">
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="flex-1 px-2 py-1 border rounded-l"
                    placeholder="Search files..."
                />
                <button
                    onClick={handleSearch}
                    className="px-3 py-1 bg-blue-500 text-white rounded-r"
                >
                    Search
                </button>
            </div>
            <div>
                {searchResults.map((result, index) => (
                    <div
                        key={index}
                        className="cursor-pointer hover:bg-gray-100 p-1"
                        onClick={() => handleResultClick(result)}
                    >
                        <div className="font-semibold">{result.path}</div>
                        <div className="text-sm text-gray-600">
                            Line {result.line}: {result.content}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default SearchPanel

