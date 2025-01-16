"use client";

import { angularProjectPrompt } from "@/data-sdk/angular";
import { nextJsTailwindProject } from "@/data-sdk/next";
import { nodeFileBasedTodoAppPrompt } from "@/data-sdk/nodejs";
import { ReactFirebaseCounterProject } from "@/data-sdk/react+firebase";
import { ReactSupabaseCounterProject } from "@/data-sdk/react+supabase";
import { reactViteProjectPrompt } from "@/data-sdk/react+vite";
import { vueViteProjectPrompt } from "@/data-sdk/vue+vite";
import StackBlitzSDK from "@stackblitz/sdk";
import sdk from '@stackblitz/sdk';

export default function Home() {
    const handleStartIDE = async () => {
        StackBlitzSDK.embedProject("embed", reactViteProjectPrompt, {
            height: 1000,
            openFile: "package.json",
            terminalHeight: 50,
            startScript: 'dev',
            theme: 'light'
        });
    }

    const getCode = async () => {
        const iframe = document.getElementById('embed') as HTMLIFrameElement;
        const vm = await sdk.connect(iframe);
        const fsSS = await vm.getFsSnapshot();
        console.log(fsSS)
    }

    return (
        <div className="h-screen flex items-center justify-center w-full">
            <button
                className="px-6 py-2 rounded-md bg-blue-500 border-black border text-white font-bold"
                onClick={handleStartIDE}
            >
                Start
            </button>
            <button onClick={getCode}></button>

            <div id="embed">
                <p>Embed will go here</p>
            </div>

        </div>
    );
}
