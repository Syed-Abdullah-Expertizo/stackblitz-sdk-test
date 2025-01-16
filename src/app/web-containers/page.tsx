'use client'

import { ReactViteProjectFilesWC } from "@/data-web-container/react+vite";
import { useRouter } from "next/navigation";
import { useState } from "react";
import CustomCodeEditor from "../components/CustomCodeEditor";
import { FileSystemItem } from "../components/types";


const WebContainerProject = () => {

    const [code, setCode] = useState<{ [key: string]: FileSystemItem }>(ReactViteProjectFilesWC)
    const router = useRouter()
    let LSD = JSON.stringify(code)
    localStorage.setItem('projData', LSD)

    const handleNext = () => {

        const relativeUrl = `${window.location.origin}/preview`;
        console.log(relativeUrl)
        window.open(relativeUrl, '_blank');
    }

    return (
        <div className="w-screen h-screen flex items-center justify-center border">

            {/* <button onClick={handleNext} className="bg-black px-4 py-2">Show Preview</button> */}
            <CustomCodeEditor code={code} setCode={setCode} />
        </div>
    );
};

export default WebContainerProject;
