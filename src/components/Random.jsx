import Spinner  from './Spinner';
import useGif from '../hooks/useGif';
 const  Random =() => {

  

    const {gif,loading,fetchData}=useGif();

  
  return (


  <div className='w-1/2  bg-green-500 rounded-lg flex flex-col items-center
  gap-y-5 mt-[15px] border border-black'>

    <h1 className='text-2xl mt-[15px] underline uppercase font-bold'>A Random Gif</h1>

    {
      loading ? (<Spinner/>):(<img src={gif} alt='' width='450px'/>)

    }


    <button className='w-10/12 bg-slate-500 text-lg py-2 rounded-lg mb-[20px] ' 
    onClick={ ()=>fetchData()}

    >Generate</button>


  </div>);
}
export default Random;
