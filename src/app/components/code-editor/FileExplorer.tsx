import React, { useMemo } from 'react'
import { FileSystemItem } from '../types'
import FileSystemView from './FileSystemView'

interface FileExplorerProps {
    code: { [key: string]: FileSystemItem }
    onSelectFile: (path: string, content: string) => void
}

const FileExplorer: React.FC<FileExplorerProps> = ({ code, onSelectFile }) => {
    const sortedCode = useMemo(() => {
        const sortFileSystem = (fileSystem: { [key: string]: FileSystemItem }): { [key: string]: FileSystemItem } => {
            const sorted: { [key: string]: FileSystemItem } = {}
            const dirs: string[] = []
            const files: string[] = []

            Object.entries(fileSystem).forEach(([key, value]) => {
                if ('directory' in value || (typeof value === 'object' && !('file' in value))) {
                    dirs.push(key)
                } else {
                    files.push(key)
                }
            })

            dirs.sort().forEach(dir => {
                sorted[dir] = 'directory' in fileSystem[dir]
                    ? { directory: sortFileSystem((fileSystem[dir] as { directory: { [key: string]: FileSystemItem } }).directory) }
                    : sortFileSystem(fileSystem[dir] as { [key: string]: FileSystemItem })
            })

            files.sort().forEach(file => {
                sorted[file] = fileSystem[file]
            })

            return sorted
        }

        return sortFileSystem(code)
    }, [code])

    return (
        <div className="p-2">
            {Object.entries(sortedCode).map(([name, item]) => (
                <FileSystemView
                    key={name}
                    item={item}
                    name={name}
                    path={name}
                    onSelectFile={onSelectFile}
                />
            ))}
        </div>
    )
}

export default FileExplorer

