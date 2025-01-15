import React from 'react'

const MyCodeEditor = ({setcode, code}:any) => {
    console.log('code',code);

    
    const firstLayerKeys = Object.keys(code);
    const handleFileCodeChange = (e:any) => {
        const newCode = {...code};
        newCode['index.html'].file.contents = e.target.value;
        let LSD = JSON.stringify(code)
    localStorage.setItem('projData', LSD)
        setcode(newCode);
    }
    
    
  return (
    <div className='w-[70%] bg-black h-[80%] flex'>
        <div className='w-[20%] bg-red-100' >
            {firstLayerKeys.map((key,index)=><div key={index} className='bg-red-300 w-full h-12 flex justify-center items-center'>
                <p>{key}</p>
            </div>)}
        </div>
        <div className='w-[80%] bg-red-200' >
            <textarea onChange={handleFileCodeChange} value ={code['index.html'].file.contents} className='w-full h-full' />
            
        </div>
    </div>

  )
}

export default MyCodeEditor



// {
//     "index.html": {
//         "file": {
//             "contents": "<!DOCTYPE html>\n  <html lang=\"en\">\n    <head>\n      <meta charset=\"UTF-8\" />\n      <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n      <title>Vite React Blog Project</title>\n    </head>\n    <body>\n      <div id=\"root\"></div>\n      <script type=\"module\" src=\"src/main.tsx\"></script>\n    </body>\n  </html>"
//         }
//     },
//     "src": {
//         "directory": {
//             "index.css": {
//                 "file": {
//                     "contents": "@tailwind base;\n        @tailwind components;\n         @tailwind utilities;"
//                 }
//             },
//             "main.tsx": {
//                 "file": {
//                     "contents": "import React from \"react\";\n  import ReactDOM from \"react-dom/client\";\n  import App from \"./App\";\n   import './index.css'\n  \n  ReactDOM.createRoot(document.getElementById(\"root\")).render(\n    <React.StrictMode>\n      <App />\n    </React.StrictMode>\n  );"
//                 }
//             },
//             "App.tsx": {
//                 "file": {
//                     "contents": "import React from \"react\";\n  import GeneratedPage from \"./generatedPage\";\n  \n  export default function App() {\n    return <GeneratedPage />;\n  };"
//                 }
//             },
//             "generatedPage.tsx": {
//                 "file": {
//                     "contents": "import React from \"react\";\n\nconst Header: React.FC = () => {\n  return (\n    <header className=\"bg-black text-white px-4 py-2 flex justify-between items-center\">\n      <div className=\"text-xl font-bold\">My Blog</div>\n      <nav className=\"flex gap-4 text-sm\">\n        <a href=\"#home\" className=\"hover:underline\">Home</a>\n        <a href=\"#about\" className=\"hover:underline\">About</a>\n        <a href=\"#categories\" className=\"hover:underline\">Categories</a>\n        <a href=\"#contact\" className=\"hover:underline\">Contact</a>\n      </nav>\n      <input\n        type=\"text\"\n        placeholder=\"Search...\"\n        className=\"ml-4 p-1 text-sm rounded border border-gray-400\"\n      />\n    </header>\n  );\n};\n\nconst HeroSection: React.FC = () => {\n  return (\n    <section className=\"bg-white text-black py-16 flex flex-col items-center\">\n      <h1 className=\"text-4xl font-extrabold mb-4\">Welcome to My Blog</h1>\n      <p className=\"text-lg mb-6 max-w-2xl text-center\">\n        Discover insights, stories, and experiences that inspire and educate.\n        Dive into a world of creativity and knowledge with our thoughtfully\n        crafted posts.\n      </p>\n      <button\n        className=\"bg-gradient-to-r from-blue-400 to-orange-400 text-white py-2 px-6 rounded-full shadow hover:opacity-90\"\n        onClick={() =>\n          document.getElementById(\"mainContent\")?.scrollIntoView({\n            behavior: \"smooth\",\n          })\n        }\n      >\n        Read More\n      </button>\n    </section>\n  );\n};\n\nconst BlogList: React.FC = () => {\n  const posts = [\n    { id: 1, title: \"First Blog Post\", date: \"Oct 1, 2023\", excerpt: \"This is the first blog post.\", image: \"image1.jpg\" },\n    { id: 2, title: \"Second Blog Post\", date: \"Oct 10, 2023\", excerpt: \"This is the second blog post.\", image: \"image2.jpg\" },\n    { id: 3, title: \"Third Blog Post\", date: \"Oct 20, 2023\", excerpt: \"This is the third blog post.\", image: \"image3.jpg\" },\n  ];\n\n  return (\n    <div id=\"mainContent\" className=\"grid gap-6 sm:grid-cols-2 md:grid-cols-3\">\n      {posts.map((post) => (\n        <div key={post.id} className=\"border rounded-lg overflow-hidden shadow hover:shadow-lg\">\n          <img src={post.image} alt={post.title} className=\"h-48 w-full object-cover\" />\n          <div className=\"p-4\">\n            <h3 className=\"font-bold text-lg\">{post.title}</h3>\n            <p className=\"text-gray-600 text-sm\">{post.date}</p>\n            <p className=\"text-gray-700 mt-2\">{post.excerpt}</p>\n            <button\n              className=\"mt-4 text-blue-500 hover:underline text-sm\"\n              onClick={() => alert(\"Read More clicked for \" + post.title)}\n            >\n              Read More\n            </button>\n          </div>\n        </div>\n      ))}\n    </div>\n  );\n};\n\nconst Footer: React.FC = () => {\n  return (\n    <footer className=\"bg-black text-white py-6\">\n      <div className=\"max-w-6xl mx-auto px-4\">\n        <p className=\"text-center text-sm\">\n          &copy; 2023 My Blog. All rights reserved.\n        </p>\n        <p className=\"text-center text-sm\">\n          <a href=\"#about\" className=\"hover:underline text-gray-400\">About</a> |\n          <a href=\"#contact\" className=\"hover:underline text-gray-400\">Contact</a>\n        </p>\n      </div>\n    </footer>\n  );\n};\n\nconst Sidebar: React.FC = () => {\n  return (\n    <aside className=\"p-4 border rounded shadow-md bg-white\">\n      <h2 className=\"font-bold text-lg mb-2\">Sidebar</h2>\n      <ul className=\"space-y-2\">\n        <li>\n          <a href=\"#link1\" className=\"text-blue-500 hover:underline\">Link 1</a>\n        </li>\n        <li>\n          <a href=\"#link2\" className=\"text-blue-500 hover:underline\">Link 2</a>\n        </li>\n        <li>\n          <a href=\"#link3\" className=\"text-blue-500 hover:underline\">Link 3</a>\n        </li>\n      </ul>\n    </aside>\n  );\n};\n\nconst GeneratedPage: React.FC = () => {\n  return (\n    <div>\n      <Header />\n      <HeroSection />\n      <div className=\"flex flex-col md:flex-row px-4 md:px-16 py-8\">\n        <div className=\"w-full md:w-2/3\">\n          <BlogList />\n        </div>\n        <div className=\"w-full md:w-1/3 mt-8 md:mt-0\">\n          <Sidebar />\n        </div>\n      </div>\n      <Footer />\n    </div>\n  );\n};\n\nexport default GeneratedPage;\n"
//                 }
//             }
//         }
//     },
//     "tailwind.config.js": {
//         "file": {
//             "contents": "module.exports = {\n    content: [\"./index.html\", \"./src/**/*.{ts,tsx}\"],\n    theme: {\n      extend: {},\n    },\n    plugins: [],\n  };"
//         }
//     },
//     "postcss.config.js": {
//         "file": {
//             "contents": "module.exports = {\n    plugins: {\n      tailwindcss: {},\n      autoprefixer: {},\n    },\n  };"
//         }
//     },
//     "vite.config.ts": {
//         "file": {
//             "contents": "import { defineConfig } from \"vite\";\nimport react from \"@vitejs/plugin-react\";\n\nexport default defineConfig({\n  plugins: [react()],\n  server: {\n    headers: {\n      \"Cross-Origin-Opener-Policy\": \"same-origin\",\n      \"Cross-Origin-Embedder-Policy\": \"require-corp\",\n    },\n  },\n});\n"
//         }
//     },
//     "package.json": {
//         "file": {
//             "contents": "{\n    \"name\": \"vite-react-ts-blog\",\n    \"version\": \"1.0.0\",\n    \"scripts\": {\n      \"dev\": \"vite\",\n      \"build\": \"vite build\",\n      \"preview\": \"vite preview\"\n    },\n    \"dependencies\": {\n      \"react\": \"^18.2.0\",\n      \"react-dom\": \"^18.2.0\"\n    },\n    \"devDependencies\": {\n      \"@vitejs/plugin-react\": \"^3.0.0\",\n      \"autoprefixer\": \"^10.4.12\",\n      \"postcss\": \"^8.4.19\",\n      \"tailwindcss\": \"^3.2.7\",\n      \"vite\": \"^4.3.9\",\n      \"typescript\": \"^4.9.5\"\n    }\n  }"
//         }
//     },
//     "tsconfig.json": {
//         "file": {
//             "contents": "{\n    \"compilerOptions\": {\n      \"target\": \"ESNext\",\n      \"lib\": [\"DOM\", \"DOM.Iterable\", \"ESNext\"],\n      \"allowJs\": false,\n      \"skipLibCheck\": true,\n      \"esModuleInterop\": true,\n      \"allowSyntheticDefaultImports\": true,\n      \"strict\": true,\n      \"forceConsistentCasingInFileNames\": true,\n      \"module\": \"ESNext\",\n      \"moduleResolution\": \"Node\",\n      \"resolveJsonModule\": true,\n      \"isolatedModules\": true,\n      \"jsx\": \"react-jsx\",\n      \"outDir\": \"./dist\"\n    },\n    \"include\": [\"src\"],\n    \"exclude\": [\"node_modules\", \"dist\"]\n  }"
//         }
//     }
// }