import { Button } from "@repo/ui/components/button";
import Image from "next/image";
import { BadgeCheck, IndianRupee, ShieldCheck } from "lucide-react";

export default function Home() {
  return (
    <>
    <div className="main">
    <nav className="flex items-center justify-between">
      <div className="pt-3 pl-12 font-semibold">hitchikr</div>
      <ul className="flex items-center gap-10 font-semibold  pt-3 pr-12">
        <li>About</li>
        <li>How it works</li>
        <Button className="cursor-pointer">Get Started</Button>
      </ul>
    </nav>
    <div className="hero flex bg-gradient-to-r from-zinc-950 to-olive-800  h-[90vh] m-5 rounded-[30px] text-white">
    <div className="left ml-10 mt-48">
      <p className="text-5xl font-bold mb-10">Hitchikr - your <br/>carpooling service.</p>
      <div className="buttons">
        <Button className="bg-white text-black mr-5 rounded-2xl p-6">Get Started</Button>
        <Button className="bg-white text-black rounded-2xl p-6">Download Now</Button>
      </div>
    </div>
    <div className="right ml-72 mt-20">
    <Image src="/hero-image-dummy.jpeg" height={600} width={200} alt="Image of hitchr app"></Image>
    </div>
    </div>

    <div className="about-us h-screen bg-gradient-to-b from-zinc-950 to-olive-800 flex flex-col items-center m-5 rounded-[30px]">
      <p className="text-5xl font-bold mb-10 text-center pt-16 text-white">About</p>
      <div className=" text-white rounded-2xl w-200 p-10 text-[16px]">
      <p>Hitchikr is redefining corporate travel across India's tech park corridors, connecting verified employees to turn daily gridlock and empty car seats into shared, sustainable rides. <br /> <br />

Every morning, millions of professionals across Outer Ring Road, Whitefield, Cyber City, and BKC battle heavy traffic and cab surge pricing. Hitchikr makes commuting fast, affordable, and safe with zero platform tolls, direct UPI fuel sharing in secure escrow, and 4-digit boarding PINs—eliminating middlemen so coworkers can split costs fairly and ride with peace of mind.</p>
</div>
<div className="features flex gap-6 mt-10">
  <div className="card bg-amber-100 w-80 h-50 rounded-2xl flex flex-col p-6">
    <div className="relative mx-auto mt-2 mb-6 size-14 shrink-0">
      <div className="absolute inset-0 opacity-55">
        <div className="absolute inset-0 rounded-[32%] bg-amber-300"></div>
        <div className="absolute inset-0 rounded-[32%] bg-amber-300 rotate-45"></div>
      </div>
      <div className="absolute inset-[22%] rounded-full bg-amber-500 flex items-center justify-center">
        <BadgeCheck className="size-4 text-white" strokeWidth={2.5} />
      </div>
    </div>
    <p className="font-bold text-sm leading-tight shrink-0">LinkedIn &amp; Work Email Verification</p>
    <p className="text-xs leading-snug mt-1 shrink-0">Ride only with colleagues verified by their corporate work email.</p>
  </div>

  <div className="card bg-blue-100 w-80 h-50 rounded-2xl flex flex-col p-6">
    <div className="relative mx-auto mt-2 mb-6 size-14 shrink-0">
      <div className="absolute inset-0 opacity-55">
        <div className="absolute inset-0 rounded-[32%] bg-blue-300"></div>
        <div className="absolute inset-0 rounded-[32%] bg-blue-300 rotate-45"></div>
      </div>
      <div className="absolute inset-[22%] rounded-full bg-blue-500 flex items-center justify-center">
        <IndianRupee className="size-4 text-white" strokeWidth={2.5} />
      </div>
    </div>
    <p className="font-bold text-sm leading-tight shrink-0">100% Direct P2P UPI Fuel Share</p>
    <p className="text-xs leading-snug mt-1 shrink-0">Settle fuel share directly via GPay, PhonePe or Paytm, with no cut.</p>
  </div>

  <div className="card bg-green-100 w-80 h-50 rounded-2xl flex flex-col p-6">
    <div className="relative mx-auto mt-2 mb-6 size-14 shrink-0">
      <div className="absolute inset-0 opacity-55">
        <div className="absolute inset-0 rounded-[32%] bg-green-400"></div>
        <div className="absolute inset-0 rounded-[32%] bg-green-400 rotate-45"></div>
      </div>
      <div className="absolute inset-[22%] rounded-full bg-green-600 flex items-center justify-center">
        <ShieldCheck className="size-4 text-white" strokeWidth={2.5} />
      </div>
    </div>
    <p className="font-bold text-sm leading-tight shrink-0">4-Digit Security PIN Handshake</p>
    <p className="text-xs leading-snug mt-1 shrink-0">A unique PIN unlocks every ride before GPS tracking.</p>
  </div>
</div>

    </div>
    </div>
    </>
  )
}