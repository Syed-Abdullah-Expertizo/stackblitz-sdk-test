import React, { useState } from 'react'
import { ChevronDown, ChevronRight, File } from 'lucide-react'
import { FileSystemItem } from '../types'

interface FileSystemViewProps {
    item: FileSystemItem
    name: string
    path: string
    onSelectFile: (path: string, content: string) => void
}

const FileSystemView: React.FC<FileSystemViewProps> = ({ item, name, path, onSelectFile }) => {
    const [isOpen, setIsOpen] = useState(false)

    const isDirectory = (item: FileSystemItem): item is { directory: { [key: string]: FileSystemItem } } | { [key: string]: FileSystemItem } =>
        'directory' in item || (typeof item === 'object' && !('file' in item))

    const isFile = (item: FileSystemItem): item is { file: { contents: string } } => 'file' in item

    const toggleOpen = () => {
        if (isDirectory(item)) {
            setIsOpen(!isOpen)
        }
    }

    const handleFileClick = () => {
        if (isFile(item)) {
            onSelectFile(path, item.file.contents)
        }
    }

    const renderChildren = () => {
        if (isDirectory(item)) {
            const children = 'directory' in item ? item.directory : item
            const sortedChildren = Object.entries(children).sort(([aName, aItem], [bName, bItem]) => {
                const aIsDirectory = isDirectory(aItem)
                const bIsDirectory = isDirectory(bItem)
                if (aIsDirectory && !bIsDirectory) return -1
                if (!aIsDirectory && bIsDirectory) return 1
                return aName.localeCompare(bName)
            })
            return sortedChildren.map(([childName, childItem]) => (
                <FileSystemView
                    key={childName}
                    item={childItem}
                    name={childName}
                    path={`${path}/${childName}`}
                    onSelectFile={onSelectFile}
                />
            ))
        }
        return null
    }

    return (
        <div>
            <div
                className="flex items-center cursor-pointer hover:bg-gray-100 p-1"
                onClick={isDirectory(item) ? toggleOpen : handleFileClick}
            >
                {isDirectory(item) ? (
                    isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />
                ) : (
                    <File size={16} />
                )}
                <span className="ml-1">{name}</span>
            </div>
            {isDirectory(item) && isOpen && (
                <div className="ml-4">
                    {renderChildren()}
                </div>
            )}
        </div>
    )
}

export default FileSystemView

