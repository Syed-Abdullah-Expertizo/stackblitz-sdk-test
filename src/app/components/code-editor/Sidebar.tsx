import React, { useState } from 'react'
import { FolderOpen, Search } from 'lucide-react'
import FileExplorer from './FileExplorer'
import SearchPanel from './SearchPanel'
import { FileSystemItem } from '../types'

interface SidebarProps {
    code: { [key: string]: FileSystemItem }
    onSelectFile: (path: string, content: string) => void
}

const Sidebar: React.FC<SidebarProps> = ({ code, onSelectFile }) => {
    const [activeTab, setActiveTab] = useState<'explorer' | 'search'>('explorer')

    return (
        <div className="w-64 h-full flex flex-col border-r">
            <div className="flex border-b">
                <button
                    className={`flex-1 p-2 ${activeTab === 'explorer' ? 'bg-gray-200' : ''}`}
                    onClick={() => setActiveTab('explorer')}
                >
                    <FolderOpen size={16} />
                </button>
                <button
                    className={`flex-1 p-2 ${activeTab === 'search' ? 'bg-gray-200' : ''}`}
                    onClick={() => setActiveTab('search')}
                >
                    <Search size={16} />
                </button>
            </div>
            <div className="flex-1 overflow-auto">
                {activeTab === 'explorer' ? (
                    <FileExplorer code={code} onSelectFile={onSelectFile} />
                ) : (
                    <SearchPanel code={code} onSelectFile={onSelectFile} />
                )}
            </div>
        </div>
    )
}

export default Sidebar

