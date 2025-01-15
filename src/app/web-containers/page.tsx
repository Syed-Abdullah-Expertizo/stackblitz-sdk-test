'use client'

import { ReactViteProjectFilesWC } from "@/data-web-container/react+vite";
import { useRouter } from "next/navigation";
import { useState } from "react";
import MyCodeEditor from "../components/MyCodeEditor";


const WebContainerProject = () => {

    const [code, setcode] = useState(ReactViteProjectFilesWC)
    const router = useRouter()
    let LSD = JSON.stringify(code)
    localStorage.setItem('projData', LSD)

    const handleNext = () => {

        const relativeUrl = `${window.location.origin}/preview`;
        console.log(relativeUrl)
        window.open(relativeUrl, '_blank');
    }

    return (
        <div className="w-screen h-screen flex items-center justify-center">
            <button onClick={handleNext} className="bg-black px-4 py-2 rounded-md text-white">Open Project</button>
            <MyCodeEditor setcode={setcode} code={code} />
        </div>
    );
};

export default WebContainerProject;
