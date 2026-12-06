type AgeProps = {
  age: string,
}

export const Age = ({ age }: AgeProps) => {
  return (
    <div>
      <h1>{age}</h1>
    </div>
  )
}
