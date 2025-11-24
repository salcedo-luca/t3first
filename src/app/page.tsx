"use client";
import { useState, useEffect } from "react";
import uploadData from "./api/upload-stuff/upload";
import { useRouter } from "next/navigation";

import Link from "next/link";

const mockUrls = ["https://8g1gbzrtit.ufs.sh/f/Aud0BeTy6JMGpYhR6qkWZwOi7qUrTSMa4myXAuvoNYL8n960",
  "https://8g1gbzrtit.ufs.sh/f/Aud0BeTy6JMGFvRKCgwPqU8iGsr3m1W9cBLvuzFoSQj26xkb", 
  "https://8g1gbzrtit.ufs.sh/f/Aud0BeTy6JMGalYCH12zCogwVdZ6hRO04jrLyBFblpei8f7S"]
const mockImages = mockUrls.map((url, index) => ({
  id: index + 1,
  url,
})); 

export default function UploadForm() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const router = useRouter();


  useEffect(() => {
    // This hook will run after the component is mounted on the client side
    // Any code that interacts with the browser (e.g., navigation, DOM manipulation) should go here
  }, []); // Empty dependency array ensures it runs only once, after initial render


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await uploadData(title, content);
    console.log(result); // Handle the result as needed
    router.push("/"); // Redirect to the home page after submission, not needed but good to have as example
  };


  return (
    <main>
      <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
        required
      />
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Content"
        required
      />
      <button type="submit">Upload</button>
    </form>



    <div><Link href="/layer02"><button className="btn btn-info">Layer 2</button></Link></div>
    <div>
      <label className="swap swap-flip text-9xl">

        <input type="checkbox" />

        <div className="swap-on">41</div>
        <div className="swap-off">67</div>
      </label>
    </div>
    <div className="flex flex-wrap gap-4">{
      mockImages.map((image) => (
        
        <div key ={image.id} className="w-48">
          <img src={image.url} alt="image" />
        </div>
        
      ))
    }
    </div>
    </main>
    );
  }
