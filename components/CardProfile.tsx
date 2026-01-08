'use client'

import Image from "next/image";
import { Users, Mail, Check } from 'lucide-react';
import { useState } from "react";

interface CardProps {
  name: string;
  image: string;
  position: string;
  bio: string;
}

const CardProfile = ({ name, image, position, bio }: CardProps) => {
const [seguindo, setSeguindo] = useState<boolean>(false)



  return (
    <>
      <div className="relative w-full max-w-100 bg-white rounded-2xl flex flex-col justify-center items-center ">
        <div className=" w-full h-35 bg-gray-200 rounded-t-2xl"></div>
        <div className="rounded-full border-5 border-[#A241C2] p-1 -m-18 bg-white">
          <Image
            src={image}
            width={136}
            height={136}
            className=" rounded-full object-cover"
            alt="image-profile"
          />
        </div>

        <div className="mt-18 py-3 px-5">
          <h1 className="font-bold text-center text-[22px]">{name}</h1>
          <p className="text-xs text-[#6B7280] text-center mt-2">{position}</p>
          <div className="flex justify-around py-2 px-5 mt-3">
            <div className="flex flex-col justify-center items-center">
              <p className="font-bold">500</p>
              <p className="text-[11px] text-[#9CA3AF] text-center">Seguidores</p>
            </div>
            <div className="flex flex-col justify-center items-center">
              <p className="font-bold">200</p>
              <p className="text-[11px] text-[#9CA3AF] text-center">Seguindo</p>
            </div>
            <div className="flex flex-col justify-center items-center">
              <p className="font-bold">52</p>
              <p className="text-[11px] text-[#9CA3AF] text-center">Projeto</p>
            </div>
          </div>
          <div className="flex justify-center items-center my-4 px-5 space-x-2">
            <button 
            onClick={()=> setSeguindo(!seguindo)}
            className={` flex-1  ${seguindo? "bg-[#10B981] shadow-[#10B9814D]": "bg-gradient-to-r  from-[#6975DD] to-[#7354AE] shadow-[#6975dd]/50"}    text-white text-sm flex justify-center items-center space-x-1 px-4 md:px-8 py-3 rounded-xl border-none font-semibold shadow-md  hover:scale-105 hover:shadow-lg transition-all duration-300`}>  {seguindo ? <><Check size={18} strokeWidth={3} /> <span className="text-[12px]">Seguindo</span></>: <><Users size={18} strokeWidth={3} /> <span className="text-[12px]">Seguir</span></>} </button>
         
           <button className="flex-1 bg-[#F3F4F6] text-[#374151] text-sm flex justify-center items-center space-x-1 px-4 md:px-8 py-3 rounded-xl border-none font-semibold shadow-md shadow-gray-400/30 hover:scale-105 hover:shadow-lg transition-all duration-300"> <Mail  size={18} strokeWidth={3} /> <span className="text-[12px]">Mensagem</span></button>
          </div>

          <p className="text-[#6B7280] text-center text-[11px] my-5">{bio}</p>
        </div>
      </div>
    </>
  );
};

export default CardProfile;
