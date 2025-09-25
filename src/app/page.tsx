import Link from "next/link";

const mockUrls = ["https://8g1gbzrtit.ufs.sh/f/Aud0BeTy6JMGpYhR6qkWZwOi7qUrTSMa4myXAuvoNYL8n960",
  "https://8g1gbzrtit.ufs.sh/f/Aud0BeTy6JMGFvRKCgwPqU8iGsr3m1W9cBLvuzFoSQj26xkb", 
  "https://8g1gbzrtit.ufs.sh/f/Aud0BeTy6JMGalYCH12zCogwVdZ6hRO04jrLyBFblpei8f7S"]
const mockImages = mockUrls.map((url, index) => ({
  id: index + 1,
  url,
}));



export default function HomePage() {
  
	return (
    <main>
    <div><Link href="/layer02">FAH</Link></div>
    <div className="flex flex-wrap gap-4">{
      mockImages.map((image) => (
        
        <div key ={image.id} className="w-48">
          <img src={image.url} alt="image" />
        </div>
        
      ))
    }
    </div></main>
	);
}
