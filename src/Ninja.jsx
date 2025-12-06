import './App.css'
import { useState } from 'react'
import ninjas from './ninjas.json'

function Ninja() {

  const [currentStartIndex, setCurrentStartIndex] = useState(0)

  const data = ninjas.ninjas;


  return (
      <section className='lg:h-screen grid grid-cols-1 gap-4 md:grid-cols-1 lg:grid-cols-2 main'>
        <article className='pr-50'>
          <h1 className='uppercase font-bebas-neue 2xl:text-[200px] xl:text-[120px] text-5xl pl-7 text-white'>I’m <span className="text-black pl-2">a ninja</span></h1>
            {
              data && data.slice(currentStartIndex, currentStartIndex + 1).map( n => 
                <div className='text-white'>
                  <h2 className='2xl:text-8xl xl:text-6xl lg:text-4xl text-2xl font-bebas-neue lg:pt-30 pl-7'>{n.title}</h2>
                  <p className='lg:text-3xl font-roboto pl-7'>{n.text}</p>
                </div>
              )
            }
        </article>
        <article className='lg:bg-[url("../img/little_substance.png")] lg:bg-contain bg-no-repeat md:grid md:grid-cols-2 lg:p-0 pt-30'>
        <img className='lg:hidden' src="../img/little_substance.png" alt="" />
          <div className='lg:absolute lg:bottom-20 lg:right-20'>
            <p className='font-bebas-neue 2xl:text-[200px] xl:text-[120px] text-5xl text-orange-background'>0 <span className='text-white'>{currentStartIndex + 1}</span></p>
            <div className='flex'>
              <button 
                onClick={ () => setCurrentStartIndex(currentStartIndex - 1) } 
                disabled={currentStartIndex <= 0 } 
                className='border-white border 2xl:text-5xl xl:text-4xl text-3xl 2xl:w-20 xl:w-15 w-10 font-bold text-white hover:bg-amber-400 disabled:bg-gray-500 disabled:cursor-not-allowed cursor-pointer'>
                    &lt;
              </button>
                
              <button 
                onClick={ () => setCurrentStartIndex(currentStartIndex + 1) } 
                disabled={currentStartIndex >= data?.length-1} 
                className='border-white border 2xl:text-5xl xl:text-4xl text-3xl 2xl:w-20 xl:w-15 w-10 font-bold text-white hover:bg-amber-400 disabled:bg-gray-500 disabled:cursor-not-allowed cursor-pointer'>
                    &gt;
              </button>
            </div>
          </div>
        </article>
      </section>
  )
}

export default Ninja
