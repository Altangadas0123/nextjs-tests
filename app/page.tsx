import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { User } from '@/components/user'
import { getNowPlayingMovies } from '@/lib/tmdb' 

const homePage = async () => {

  const data = await getNowPlayingMovies();
  console.log(data);

  return (
    <div className='flex flex-col'>
      <Link href='/page2'><Button className='w-50 h-20 text-3xl'>age is ...</Button></Link>
      <User name="alex"/>
    </div>
  )
}

export default homePage