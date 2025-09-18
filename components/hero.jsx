"use client";

import Link from "next/link";
import { Button } from "./ui/button";
import Image from "next/image";

const HeroSection = () => {
    return (
        <div>
            <div className="">
                <h1 className="content mt-40">
                    Manage Your Finances <br /> With Intelligence
                </h1>
                <p className="para mt-5">
                    An AI-powered financial management platform that helps you track,<br/>
                    analyze,and optimize your spending with real-time insights.
                </p>
                <div>
                    <Link href="/dashboard">
                        <Button size="lg" className="ml-150 mt-10 mb-10">
                            Get Started
                        </Button>
                    </Link>
                    <Link href="">
                        <Button size="lg" variant='outline' className="px-8 ml-5">
                            Watch Demo
                        </Button>
                    </Link>
                </div>
                <div>
                     <div>
                        <Image 
                        src="/banner.jpeg" 
                        width={1280} 
                        height={720}
                        alt="Dashboard Preview"
                        className="rounded-lg shadow-2xl border mx-auto"
                        priority
                        />
                     </div>
                </div>
            </div>
        </div>
    )
}

export default HeroSection;