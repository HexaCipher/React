
import{ArrowRight} from 'lucide-react'

const RightCardContent = (props) => {
    console.log(props)
  return (
    <div className='absolute  inset-0 z-0 top-0 left-0 h-full w-full  flex justify-between flex-col p-8'>
        <h1 className='bg-white h-14 w-14 flex justify-center items-center text-2xl font-semibold rounded-full '>{props.id}</h1>
        <div>
            <p className='leading-relaxed text-lg pb-14 text-white font-semibold '>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nulla architecto autem perferendis natus atque nostrum?
            </p>
            <div className='flex justify-between '>
                <button className='bg-blue-600 text-white px-7 py-2 rounded-full font-semibold'>{props.tag}</button>
                <button className='bg-blue-600 px-3 py-3 rounded-full'><ArrowRight color='white' /></button>
            </div>
        </div>
        </div>
  )
}

export default RightCardContent