
type UserProps = {
  name: string,
}

export const User = ({ name }: UserProps) => {
  return (
    <div>
      <h1>Name: {name}</h1>
    </div>
  )
}
