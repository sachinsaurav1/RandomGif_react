import Spinner  from './Spinner';
import useGif from '../hooks/useGif';
import { useState } from 'react';


 const  Tag =() => { 

  const[tag,setTag]=useState('car');

  const {gif,loading,fetchData}=useGif(tag);
 
  
  return (


  <div className='w-1/2  bg-blue-500 rounded-lg flex flex-col items-center
  gap-y-5 mt-[15px] border border-black'>

    <h1 className='text-2xl mt-[15px] underline uppercase font-bold'> Random {tag} Gif</h1>

    {
      loading ? (<Spinner/>):(<img src={gif} alt='' width='450px'/>)

    }

    <input
      className='w-10/12 py-2 rounded-lg mb-[3px] text-center'
      onChange={ (event)=>  setTag(event.target.value)}
      value={tag}
    />


    <button className='w-10/12 bg-slate-500 text-lg py-2 rounded-lg mb-[20px] '
     onClick={ ()=> fetchData(tag)}

    >Generate</button>
 
 
  </div>);
}
export default Tag;
