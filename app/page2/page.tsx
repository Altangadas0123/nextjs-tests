import { Age } from "@/components/age"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const page = () => {
  return (
    <div>
      <Link href='/'><Button className='w-50 h-20 text-3xl'>Back</Button></Link>
      <Age age="20"/>
    </div>
  )
}

export default page