"use client";
import { useState } from 'react';
import SkillsCard from "@/src/components/SkillsCard"
import StoryCard from "@/src/components/StoryCard"
import InProgress from "@/src/components/InProgress"

export default function AboutSwitcher() {

    const [index, setIndex] = useState(0);
    const cards = [<StoryCard/ >, <SkillsCard/ >, <InProgress/ >];

    const handleClick = (updateIndex: number) => {
        setIndex(updateIndex);
    };

    return(
       <>
             <div className="flex flex-row justify-center items-start">
                <button
                    onClick={() => handleClick(0)}
                    className="rounded bg-white px-4 px-2 text-black hover:bg-gray-700">
                        Who I Am
                </button>

                <button
                    onClick={() => handleClick(1)}
                    className="rounded bg-white px-4 px-2 text-black hover:bg-gray-700">
                        What I Can Do
                </button>

                <button
                    onClick={() => handleClick(2)}
                    className="rounded bg-white px-4 px-2 text-black hover:bg-gray-700">
                        What I'm Working On
                </button>
            </div>

            <div className="flex justify-center">
                {cards[index]}
            </div>
       </>
    )

}