import Link from 'next/link'
export default function Layer2Page() {
  return (
    <main className="">
      <div><Link href="/"><button className ="btn btn-success">Home Page</button></Link></div>
        (Second page yaaaas)
      <div>
      <label className="swap swap-flip text-9xl">

        <input type="checkbox" />

        <div className="swap-on">tuah</div>
        <div className="swap-off">hawk</div>
      </label>
      </div>
    </main>
  );
}
